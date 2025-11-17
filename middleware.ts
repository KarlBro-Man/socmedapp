// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  console.log("MIDDLEWARE TOKEN:", token);

  // If user is not logged in → allow or redirect to login (your choice)
  if (!token) return NextResponse.next();

  // Protect /dashboard route
  if (req.nextUrl.pathname.startsWith("/dashboard")) {
    if (token.onboarded === false) {
      const url = req.nextUrl.clone();
      url.pathname = "/onboarding"; // redirect to onboarding
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// Apply only to /dashboard/*
export const config = {
  matcher: ["/dashboard/:path*"],
};
