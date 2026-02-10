import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const appDomain = process.env.NEXT_PUBLIC_APP_DOMAIN || "cardnoble.com";
  const url = request.nextUrl.clone();

  // Extract subdomain
  const subdomain = getSubdomain(hostname, appDomain);

  // If there's a subdomain, rewrite to the merchant route group
  if (subdomain) {
    url.pathname = `/${subdomain}${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

function getSubdomain(hostname: string, appDomain: string): string | null {
  // Handle localhost development
  if (hostname.includes("localhost")) {
    // Support local subdomains like kevinphp.localhost:3000
    const parts = hostname.split(".");
    if (parts.length > 1 && parts[0] !== "www") {
      return parts[0];
    }
    return null;
  }

  // Production: extract from *.cardnoble.com
  if (!hostname.endsWith(appDomain)) return null;
  const sub = hostname.replace(`.${appDomain}`, "");
  if (sub === hostname || sub === "www" || sub === "") return null;
  return sub;
}

export const config = {
  matcher: [
    // Match all paths except Next.js internals and static files
    "/((?!_next/static|_next/image|favicon.ico|api/).*)",
  ],
};
