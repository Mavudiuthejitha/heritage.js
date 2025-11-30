// app/api/auth/me/route.js
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { getUserByEmail, getUsers } from "@/lib/db";

export async function GET(req) {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.split(";").map(s => s.trim()).find(s => s.startsWith("auth_token="));
  if (!match) return NextResponse.json({ user: null });

  const token = match.split("=")[1];
  const payload = verifyToken(token);
  if (!payload) return NextResponse.json({ user: null });

  const users = getUsers();
  const user = users.find(u => u.id === payload.id);
  if (!user) return NextResponse.json({ user: null });

  const { password, ...safe } = user;
  return NextResponse.json({ user: safe });
}
