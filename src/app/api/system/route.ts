import { NextResponse } from "next/server";
import { getSystemHealth } from "@/lib/selectors";

export async function GET() {
  return NextResponse.json(getSystemHealth());
}
