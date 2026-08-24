import { NextResponse } from "next/server";
import { getPortfolioOverview } from "@/lib/selectors";

export async function GET() {
  return NextResponse.json(getPortfolioOverview());
}
