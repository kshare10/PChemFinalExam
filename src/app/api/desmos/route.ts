import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();

  const apiKey = process.env.DESMOS_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "DESMOS_API_KEY environment variable is not configured." },
      { status: 503 }
    );
  }

  const upstream = await fetch(
    `https://www.desmos.com/api/v1.12/calculator.js?apiKey=${encodeURIComponent(apiKey)}`,
    {
      cache: "no-store",
    }
  );

  if (!upstream.ok) {
    return NextResponse.json(
      { error: `Failed to load Desmos API (${upstream.status}).` },
      { status: 502 }
    );
  }

  const scriptBody = await upstream.text();

  return new Response(scriptBody, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "private, max-age=3600, stale-while-revalidate=600",
    },
  });
}
