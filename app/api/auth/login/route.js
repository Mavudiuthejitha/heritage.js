// app/api/auth/login/route.js
import { NextResponse } from "next/server";
import { getUserByEmail } from "@/lib/db"; // your db helper (file-based or mongoose)
import { verifyPassword, signToken } from "@/lib/auth";
import cookie from "cookie";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body || {};

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    // get user from your db helper
    const user = getUserByEmail(email);
    if (!user) {
      // don't leak which field failed — but return 401
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // verify password (works for bcrypt hashed passwords)
    const ok = await verifyPassword(password, user.password);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // create token
    const token = signToken({ id: user.id, email: user.email, role: user.role });

    // set httpOnly cookie
    const res = NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });

    res.headers.set("Set-Cookie", cookie.serialize("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    }));

    return res;
  } catch (err) {
    // critical: print stack trace to server terminal for debugging
    console.error("[API /api/auth/login] unexpected error:", err && err.stack ? err.stack : err);

    // Return friendly message to client but include a small hint
    return NextResponse.json({ error: "Server error while logging in. Check server logs." }, { status: 500 });
  }
}
