// app/api/monuments/[id]/route.js
import { NextResponse } from "next/server";
import { getMonumentById, updateMonument, deleteMonument } from "@/lib/db";

export async function GET(req, { params }) {
  const m = getMonumentById(params.id);
  if (!m) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: m });
}

export async function PUT(req, { params }) {
  const patch = await req.json();
  const updated = updateMonument(params.id, patch);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: updated });
}

export async function DELETE(req, { params }) {
  const ok = deleteMonument(params.id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true }, { status: 204 });
}
