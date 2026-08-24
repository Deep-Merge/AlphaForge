import { NextResponse } from "next/server";
import { getFsmForPosition, getFsmSnapshots } from "@/lib/selectors";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const positionId = searchParams.get("positionId");
  if (positionId) {
    const snap = getFsmForPosition(positionId);
    if (!snap) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(snap);
  }
  return NextResponse.json(getFsmSnapshots());
}
