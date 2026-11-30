import { NextResponse, type NextRequest } from "next/server";
import {
  clientIp,
  normaliseQrCode,
  parseQrDeviceSignals,
  qrPlatformOf,
  recordQrScan,
  userAgentOf,
} from "@/lib/qr";

// POST /q/<code>/scan — called by the iPhone page that /q/<code> serves, with
// the device signals only the browser can read. Forwards them to the backend
// with the visitor's IP and UA (which the backend can't see from here), so the
// app can match itself to the poster on first launch. The page leaves for the
// App Store whatever this returns.
export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 2_048;

const reply = (status: number) => new NextResponse(null, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = normaliseQrCode((await params).code);
  if (!code) return reply(404);

  const text = await request.text().catch(() => "");
  if (!text || text.length > MAX_BODY_CHARS) return reply(400);
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return reply(400);
  }
  const device = parseQrDeviceSignals(json);
  if (!device) return reply(400);

  try {
    const scan = await recordQrScan(code, {
      platform: qrPlatformOf(request.headers.get("user-agent") ?? ""),
      client_ip: clientIp(request.headers),
      user_agent: userAgentOf(request.headers),
      device,
    });
    return reply(scan ? 204 : 404);
  } catch (err) {
    console.warn("[qr] device scan not recorded:", err instanceof Error ? err.message : err);
    return reply(502);
  }
}
