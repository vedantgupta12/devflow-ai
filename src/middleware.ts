import { auth } from "@/auth";

import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;

  const { pathname } = req.nextUrl;

  // Protect dashboard routes
  if (pathname.startsWith("/dashboard") && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
 if (
  isLoggedIn &&
  (pathname.startsWith("/login") || pathname.startsWith("/signup"))
) {
  return NextResponse.redirect(new URL("/dashboard", req.url));
}
  return NextResponse.next();
});


export const config = {
  matcher: ["/dashboard/:path*",
    "/login",
    "/signup"
  ],
};