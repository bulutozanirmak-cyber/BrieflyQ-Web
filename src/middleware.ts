import { NextRequest, NextResponse } from "next/server";

/*
 * Pre-launch gate.
 *
 * Visitors on the public domains (brieflyq.com, www.brieflyq.com) see the
 * "Coming Soon" cover. Every other host, such as the Vercel team URL that
 * only signed-in team members can open, serves the full site as a preview.
 *
 * To launch the site, set LAUNCH_GATE to false (or delete this file) and
 * deploy again.
 */
const LAUNCH_GATE = true;
const PUBLIC_HOSTS = new Set(["brieflyq.com", "www.brieflyq.com"]);

export function middleware(request: NextRequest) {
  if (!LAUNCH_GATE) return NextResponse.next();

  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  if (!PUBLIC_HOSTS.has(host)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/coming-soon.html";
  url.search = "";
  const response = NextResponse.rewrite(url);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  // Gate every page, the feed and the sitemap. Leave build files, the cover's
  // own fonts, icons, robots.txt and the Google verification file reachable.
  matcher: [
    "/((?!_next/|coming-soon|favicon|robots\\.txt|google6a3339ac748273ef\\.html|api/).*)",
  ],
};
