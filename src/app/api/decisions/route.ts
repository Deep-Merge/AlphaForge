import { NextResponse } from "next/server";
import { getDecisions } from "@/lib/selectors";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit");
  const data = getDecisions(limit ? Number(limit) : undefined);
  return NextResponse.json(data);
}
