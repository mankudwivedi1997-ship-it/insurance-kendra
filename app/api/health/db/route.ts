import { NextResponse } from "next/server";
import { checkDatabaseConnection } from "@/lib/db/health";

export const runtime = "nodejs";

export async function GET() {
  try {
    const database = await checkDatabaseConnection();

    return NextResponse.json({
      status: "ok",
      database
    });
  } catch {
    return NextResponse.json(
      {
        status: "error",
        database: {
          ok: false
        }
      },
      { status: 503 }
    );
  }
}
