import { NextRequest, NextResponse } from "next/server"
import { GetHomeParams } from "../types"
import { getHome } from "../endpoints"
import { ApiError } from "../client"

export async function GET(request: NextRequest) {
  const params: GetHomeParams = {
    period: request.nextUrl.searchParams.get("period") ?? null,
  }

  try {
    const data = await getHome(params)
    return NextResponse.json(data)
  } catch (err) {
    if (err instanceof ApiError) {
      return NextResponse.json({ detail: err.detail ?? err.message }, { status: 502 })
    }
    throw err
  }
}
