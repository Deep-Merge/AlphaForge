import { NextResponse } from "next/server";
import { getNews, getSentiment } from "@/lib/selectors";

export async function GET() {
  return NextResponse.json({
    sentiment: getSentiment(),
    news: getNews(),
  });
}
