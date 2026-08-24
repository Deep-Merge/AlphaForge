import { NextResponse } from "next/server";
import { getAllTrades, getOpenTrades } from "@/lib/selectors";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const data = status === "open" ? getOpenTrades() : getAllTrades();
  return NextResponse.json(data);
}
