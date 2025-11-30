// app/api/monuments/route.js
import { NextResponse } from "next/server";
import { getMonuments, addMonument } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ data: getMonuments() });
}

export async function POST(req) {
  const body = await req.json();
  // validate minimal fields
  if (!body.id || !body.name) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const created = addMonument(body);
  return NextResponse.json({ data: created }, { status: 201 });
}
