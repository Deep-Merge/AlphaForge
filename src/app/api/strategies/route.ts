import { NextResponse } from "next/server";
import { getStrategies } from "@/lib/selectors";

export async function GET() {
  return NextResponse.json(getStrategies());
}
