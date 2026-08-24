import { NextResponse } from "next/server";
import { getScanner } from "@/lib/selectors";

export async function GET() {
  return NextResponse.json(getScanner());
}
