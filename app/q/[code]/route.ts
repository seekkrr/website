import { after, NextResponse, type NextRequest } from "next/server";
import {
  clientIp,
  isNonHumanAgent,
  normaliseQrCode,
  qrAppStoreUrl,
  qrPlatformOf,
  qrPlayStoreUrl,
  recordQrScan,
  userAgentOf,
} from "@/lib/qr";
import { iosStorePage } from "./iosPage";

// QR posters: https://seekkrr.com/q/<code>
// Records the scan server-side (so the API sees the visitor's IP/UA, not
// Vercel's), then sends the visitor on:
//   - Android -> Play Store, with the code in the install referrer
//   - iOS     -> a tiny page that posts device signals to /q/<code>/scan, so
//                the app can match itself to the poster on first launch, then
//                leaves for the App Store
//   - desktop (and phones we can't place) -> /app
// The destination never depends on the API: an unknown or inactive code, or an
// API that is down, still lands on the store. The scan is recorded after the
// response is sent, so a slow API never holds up the redirect.
// When the app is installed, the OS opens seekkrr.com/q/<code> in the app via
// universal/app links before this handler runs, and the app counts the scan.
export const dynamic = "force-dynamic";

const NO_STORE = "no-store";

function logScanError(err: unknown) {
  console.warn("[qr] scan not recorded:", err instanceof Error ? err.message : err);
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = normaliseQrCode((await params).code);
  const ua = request.headers.get("user-agent") ?? "";
  const platform = qrPlatformOf(ua);

  const redirectTo = (target: string) => {
    const res = NextResponse.redirect(new URL(target, request.url), 302);
    // Every scan has to reach the server to be counted.
    res.headers.set("Cache-Control", NO_STORE);
    res.headers.set("X-Robots-Tag", "noindex");
    return res;
  };

  const record = code !== null && request.method === "GET" && !isNonHumanAgent(ua);
  if (record) {
    const body = { platform, client_ip: clientIp(request.headers), user_agent: userAgentOf(request.headers) };
    after(() => recordQrScan(code, body).catch(logScanError));
  }

  if (platform === "android") return redirectTo(qrPlayStoreUrl(code));
  if (platform !== "ios") return redirectTo("/app");

  const appStoreUrl = qrAppStoreUrl(code);
  if (!record) return redirectTo(appStoreUrl);

  const nonce = crypto.randomUUID().replace(/-/g, "");
  const html = iosStorePage({ appStoreUrl, scanUrl: `/q/${code}/scan`, nonce });
  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": NO_STORE,
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy": [
        "default-src 'none'",
        "img-src 'self'",
        "connect-src 'self'",
        `style-src 'nonce-${nonce}'`,
        `script-src 'nonce-${nonce}'`,
        "base-uri 'none'",
        "form-action 'none'",
        "frame-ancestors 'none'",
      ].join("; "),
    },
  });
}
