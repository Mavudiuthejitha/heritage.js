// app/api/auth/logout/route.js
import { NextResponse } from "next/server";
import cookie from "cookie";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.headers.set("Set-Cookie", cookie.serialize("auth_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    sameSite: "lax",
    maxAge: -1,
  }));
  return res;
}
