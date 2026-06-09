import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({
    ok: true,
    phase: 1,
    message:
      "Scripted engine is driving the POCs. This endpoint is reserved for the Phase 2 LLM swap.",
    echo: body,
  });
}
