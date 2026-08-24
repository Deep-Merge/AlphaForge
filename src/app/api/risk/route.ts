import { NextResponse } from "next/server";
import {
  getCanonicalExposure,
  getRiskWarnings,
} from "@/lib/selectors";

export async function GET() {
  return NextResponse.json({
    exposure: getCanonicalExposure(),
    warnings: getRiskWarnings(),
  });
}
