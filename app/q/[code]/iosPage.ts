import { siteConfig } from "@/lib/config/site";

// The page an iPhone sees for a moment after scanning a poster. It exists only to
// read a few device signals the server can't see (screen size, pixel ratio,
// language, time zone) and post them to /q/<code>/scan, so the app can match
// itself to the poster on first launch. Then it leaves for the App Store, within
// about 800 ms even if that post fails. Plain HTML, no framework bundle: it has
// to be on screen and gone fast.
const REDIRECT_AFTER_MS = 800;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// JSON is valid JavaScript; escaping "<" keeps a value from closing the script tag.
const jsValue = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export function iosStorePage({
  appStoreUrl,
  scanUrl,
  nonce,
}: {
  appStoreUrl: string;
  /** The site's own /q/<code>/scan. */
  scanUrl: string;
  nonce: string;
}): string {
  const href = escapeHtml(appStoreUrl);
  const name = escapeHtml(siteConfig.name);
  const logo = escapeHtml(siteConfig.assets.logoIconPath);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#FDFDFD">
<title>Get ${name}</title>
<noscript><meta http-equiv="refresh" content="0;url=${href}"></noscript>
<style nonce="${nonce}">
  *{box-sizing:border-box}
  html,body{margin:0;height:100%}
  body{display:flex;align-items:center;justify-content:center;padding:24px;background:#FDFDFD;color:#003634;
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  .card{width:100%;max-width:360px;padding:32px 24px;text-align:center;background:#fff;border:3px solid #000;border-radius:32px;
    box-shadow:10px 10px 0 #FECD36}
  .logo{display:block;width:72px;height:72px;margin:0 auto;border-radius:50%}
  h1{margin:20px 0 0;font-size:24px;font-weight:800;line-height:1.2}
  p{margin:8px 0 0;font-size:15px;line-height:1.45;color:rgba(0,0,0,.6)}
  .spinner{width:28px;height:28px;margin:20px auto 0;border:3px solid rgba(0,54,52,.15);border-top-color:#003634;
    border-radius:50%;animation:spin .8s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){.spinner{animation-duration:2.4s}}
  .btn{display:inline-block;margin-top:24px;padding:14px 26px;font-size:16px;font-weight:800;color:#000;text-decoration:none;
    background:#FECD36;border:2px solid #000;border-radius:999px;box-shadow:4px 4px 0 #000}
  .btn:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #000}
</style>
</head>
<body>
<main class="card">
  <img class="logo" src="${logo}" alt="${name}" width="72" height="72">
  <h1>Opening the App Store&hellip;</h1>
  <p>Get ${name} to find hidden gems picked by locals.</p>
  <div class="spinner" role="status" aria-label="Opening the App Store"></div>
  <a class="btn" href="${href}">Open the App Store</a>
</main>
<script nonce="${nonce}">
(function () {
  var store = ${jsValue(appStoreUrl)};
  var scanUrl = ${jsValue(scanUrl)};
  var gone = false;
  function go() {
    if (gone) return;
    gone = true;
    window.location.replace(store);
  }
  setTimeout(go, ${REDIRECT_AFTER_MS});
  if (!window.fetch) return go();
  try {
    fetch(scanUrl, {
      method: "POST",
      keepalive: true,
      credentials: "omit",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        screen_w: screen.width,
        screen_h: screen.height,
        pixel_ratio: window.devicePixelRatio || 1,
        language: navigator.language || "",
        tz_offset_min: -new Date().getTimezoneOffset()
      })
    }).then(go, go);
  } catch (e) {
    go();
  }
})();
</script>
</body>
</html>
`;
}
