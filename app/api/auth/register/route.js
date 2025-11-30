// app/api/auth/register/route.js
import { NextResponse } from "next/server";
import { getUserByEmail, addUser } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

export async function POST(req) {
  const body = await req.json();
  const { name, email, password, role = "user" } = body;

  if (!name || !email || !password) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (getUserByEmail(email)) {
    return NextResponse.json({ error: "User already exists" }, { status: 409 });
  }

  const hashed = await hashPassword(password);
  const user = { id: `u_${Date.now()}`, name, email, password: hashed, role };

  addUser(user);
  // Do not return password
  const { password: _p, ...safe } = user;
  return NextResponse.json({ user: safe }, { status: 201 });
}
