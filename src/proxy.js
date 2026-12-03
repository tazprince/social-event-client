import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  // User is not logged in
  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);

    // Save the requested page
    const callbackURL =
      request.nextUrl.pathname + request.nextUrl.search;

    loginUrl.searchParams.set("callbackURL", callbackURL);

    return NextResponse.redirect(loginUrl);
  }

  // Allow the request
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/create-event/:path*",
    "/manage-events/:path*",
    "/joined-events/:path*",
  ],
};
