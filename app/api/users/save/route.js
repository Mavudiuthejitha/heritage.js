import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { getUsers, saveUsers } from "@/lib/db";

export async function POST(req) {
  try {
    const body = await req.json();
    const { id } = body; // monument ID

    const token = req.cookies.get("auth_token")?.value;
    if (!token) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

    const userData = verifyToken(token);
    const users = getUsers();
    const user = users.find(u => u.id === userData.id);

    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Add to saved list if not already there
    if (!user.saved.includes(id)) {
      user.saved.push(id);
      saveUsers(users);
    }

    return NextResponse.json({ success: true, saved: user.saved });

  } catch (err) {
    console.error("SAVE ERROR:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
