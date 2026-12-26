import { NextRequest, NextResponse } from "next/server";

// nexflow.fahadrehmani.com serves the NexFlow company site.
// Root rewrites to /nexflow. Blog, admin and api paths pass through
// unchanged so links work on both domains. Main domain is untouched.
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  const isNexflow = host.startsWith("nexflow.");
  if (!isNexflow) return NextResponse.next();
  const { pathname } = req.nextUrl;
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/nexflow";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
