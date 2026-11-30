// ─── QR posters (website) ──────────────────────────────────────────────────
// A poster's QR opens https://seekkrr.com/q/<code>. The /q/ route records the
// scan with the backend and sends the visitor to the app's store; the backend
// counts scans, installs and logins per poster for the admin portal.
//
// The redirect never depends on these calls: an unknown or inactive code, or an
// API that is down or slow, still sends the visitor to the store. So every call
// here has a short timeout, and /q/<code> records its scan after the redirect
// has been sent.
// ────────────────────────────────────────────────────────────────────────────

import { ApiError, request } from "@/lib/api";
import { siteConfig } from "@/lib/config/site";

const QR_API_TIMEOUT_MS = 3_000;

// Codes are generated as 8 lowercase a-z0-9 characters; accept a little more
// (mixed case, 4-16 long) so a hand-typed or older code still resolves.
const QR_CODE_RE = /^[A-Za-z0-9]{4,16}$/;

// Optional App Store Connect provider token (the pt= of an App Analytics campaign
// link). With it, iPhones land on the App Store with pt/ct/mt, so App Store
// Connect shows each poster as its own campaign. Inlined at build time.
const appStoreProviderToken = process.env.NEXT_PUBLIC_APPSTORE_PROVIDER_TOKEN?.trim() || null;

export type QrPlatform = "android" | "ios" | "desktop" | "other";
export type QrAudience = "general" | "creator" | "business";

/** What the iPhone page sends, read from the browser (see app/q/[code]/iosPage.ts). */
export interface QrDeviceSignals {
  screen_w: number;
  screen_h: number;
  pixel_ratio: number;
  language: string;
  tz_offset_min: number;
}

export interface QrScanBody {
  platform: QrPlatform;
  client_ip: string | null;
  user_agent: string | null;
  device?: QrDeviceSignals;
}

export interface QrScanResult {
  code: string | null;
  audience: QrAudience | null;
  active: boolean;
}

/** The lowercased code, or null when it can't be a poster code. */
export function normaliseQrCode(raw: string): string | null {
  return QR_CODE_RE.test(raw) ? raw.toLowerCase() : null;
}

/** Platform from the user agent. iPadOS Safari reports "Macintosh" with a "Mobile" token. */
export function qrPlatformOf(ua: string): QrPlatform {
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && /mobile/i.test(ua))) return "ios";
  if (/mobile/i.test(ua)) return "other";
  return "desktop";
}

/** The visitor's IP as Vercel forwards it (the same logic as the /t/ creator links). */
export function clientIp(headers: Headers): string | null {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || headers.get("x-real-ip")?.trim() || null;
  return ip ? ip.slice(0, 64) : null;
}

/** The user agent, trimmed to what the backend stores. */
export function userAgentOf(headers: Headers): string | null {
  return headers.get("user-agent")?.slice(0, 400) || null;
}

// Link previews and crawlers still get redirected, but don't count as scans.
// "bot" only before / ; ) or -, so a phone model like "Cubot X30" still counts.
const NON_HUMAN_UA_RE =
  /bot[/;)-]|crawler|spider|slurp|facebookexternalhit|whatsapp\/|skypeuripreview|bingpreview|headlesschrome/i;

export function isNonHumanAgent(ua: string): boolean {
  return NON_HUMAN_UA_RE.test(ua);
}

/**
 * Play Store link. With a code, the install referrer carries it as a single
 * URL-encoded `referrer` param; the app reads `qr` from it on first launch.
 */
export function qrPlayStoreUrl(code: string | null): string {
  const url = new URL(siteConfig.playStoreUrl);
  if (code) url.searchParams.set("referrer", `utm_source=seekkrr&utm_medium=qr_poster&qr=${code}`);
  return url.toString();
}

/** App Store link, with Apple campaign params when a provider token is configured. */
export function qrAppStoreUrl(code: string | null): string {
  const url = new URL(siteConfig.appStoreUrl);
  if (code && appStoreProviderToken) {
    url.searchParams.set("pt", appStoreProviderToken);
    url.searchParams.set("ct", `qr_${code}`);
    url.searchParams.set("mt", "8");
  }
  return url.toString();
}

/** Device signals from an untrusted body, or null when any of them is missing or implausible. */
export function parseQrDeviceSignals(input: unknown): QrDeviceSignals | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const v = input as Record<string, unknown>;
  const int = (x: unknown, min: number, max: number) =>
    typeof x === "number" && Number.isInteger(x) && x >= min && x <= max ? x : null;

  const screen_w = int(v.screen_w, 1, 20_000);
  const screen_h = int(v.screen_h, 1, 20_000);
  const tz_offset_min = int(v.tz_offset_min, -900, 900);
  const pixel_ratio =
    typeof v.pixel_ratio === "number" && Number.isFinite(v.pixel_ratio) && v.pixel_ratio > 0 && v.pixel_ratio <= 10
      ? v.pixel_ratio
      : null;
  const language =
    typeof v.language === "string" && /^[A-Za-z0-9_-]{1,35}$/.test(v.language) ? v.language : null;

  if (screen_w === null || screen_h === null || tz_offset_min === null || pixel_ratio === null || !language) {
    return null;
  }
  return { screen_w, screen_h, pixel_ratio, language, tz_offset_min };
}

/**
 * POST /api/v2/qr/{code}/scan — records a scan (the backend dedupes per device
 * per day). Returns null for an unknown code (404); throws when the API fails
 * or doesn't answer within the timeout.
 */
export async function recordQrScan(code: string, body: QrScanBody): Promise<QrScanResult | null> {
  try {
    const data = await request<Record<string, unknown> | null>(`/api/v2/qr/${encodeURIComponent(code)}/scan`, {
      method: "POST",
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(QR_API_TIMEOUT_MS),
    });
    const audience = data?.audience;
    return {
      code: typeof data?.code === "string" ? data.code : null,
      audience: audience === "general" || audience === "creator" || audience === "business" ? audience : null,
      active: data?.active === true,
    };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}
