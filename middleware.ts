import { NextRequest, NextResponse } from 'next/server';

/**
 * Country blocking.
 *
 * Set BLOCKED_COUNTRIES to the ISO 3166-1 alpha-2 codes you want to turn away.
 * An empty array disables blocking entirely, which is the clean way to undo
 * this without deleting the file.
 *
 * Two deliberate exemptions:
 *   - Search engine crawlers always get through. Google and Bing crawl from
 *     shifting locations, and a blocked crawler means pages dropping out of
 *     the index - far more damage than the traffic this turns away.
 *   - robots.txt and sitemap.xml are never blocked, for the same reason.
 *
 * Note this is IP-based, so a visitor on a VPN is seen as wherever their exit
 * node is. It filters ordinary traffic, not anyone who wants around it.
 */

const BLOCKED_COUNTRIES: string[] = ['IN'];

const CRAWLER_UA =
  /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|applebot|facebookexternalhit|twitterbot|linkedinbot|petalbot|gptbot|claudebot|perplexitybot|ccbot|google-extended|chrome-lighthouse|vercel/i;

const ALWAYS_ALLOW = new Set(['/robots.txt', '/sitemap.xml', '/favicon.ico']);

export function middleware(req: NextRequest) {
  if (BLOCKED_COUNTRIES.length === 0) return NextResponse.next();

  const { pathname } = req.nextUrl;
  if (ALWAYS_ALLOW.has(pathname)) return NextResponse.next();

  // Never block crawlers - losing the index would cost far more than this saves.
  const ua = req.headers.get('user-agent') || '';
  if (CRAWLER_UA.test(ua)) return NextResponse.next();

  const country =
    req.headers.get('x-vercel-ip-country') || (req as any).geo?.country || '';
  if (!BLOCKED_COUNTRIES.includes(country.toUpperCase())) return NextResponse.next();

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Not available in your region</title>
<style>
  :root { color-scheme: dark; }
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center;
         background:#0a0a0c; color:#f4f2ed;
         font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
  main { max-width:30rem; padding:2rem; text-align:center; }
  h1 { font-size:1.4rem; font-weight:600; margin:0 0 .75rem; }
  p { margin:0 0 1rem; line-height:1.6; color:rgba(244,242,237,.65); font-size:.95rem; }
  a { color:#7ABE6B; }
</style></head>
<body><main>
  <h1>Not available in your region</h1>
  <p>Design World Studio works with clients in the United States, and this site isn't available where you're browsing from.</p>
  <p>If you believe you're seeing this in error, email <a href="mailto:hello@designworldstudio.com">hello@designworldstudio.com</a>.</p>
</main></body></html>`;

  return new NextResponse(html, {
    status: 451,
    headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex' },
  });
}

export const config = {
  // Skip Next internals and static files so blocking costs nothing on assets.
  matcher: ['/((?!_next/static|_next/image|media|js|css|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff|woff2|mp4)$).*)'],
};
