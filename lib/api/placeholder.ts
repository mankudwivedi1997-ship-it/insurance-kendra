import { NextResponse } from "next/server";

export function placeholderGet(moduleName: string) {
  return NextResponse.json({
    module: moduleName,
    status: "not_implemented"
  });
}
