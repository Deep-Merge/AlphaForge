import { NextResponse } from "next/server";
import { getDecisionsForTrade, getFsmForTrade, getTradeById } from "@/lib/selectors";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const trade = getTradeById(id);
  if (!trade) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({
    trade,
    decisions: getDecisionsForTrade(id),
    fsm: getFsmForTrade(id) ?? null,
  });
}
