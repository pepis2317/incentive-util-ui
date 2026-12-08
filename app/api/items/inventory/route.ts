import { NextRequest, NextResponse } from "next/server"
import { GetItemParams } from "../../types"
import { getItemsInventory } from "../../endpoints"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const params: GetItemParams = {
    item_query: searchParams.get("item_query") ?? null,
    page: searchParams.has("page") ? Number(searchParams.get("page")) : 1,
    page_size: searchParams.has("page_size") ? Number(searchParams.get("page_size")) : 10
  }

  const items = await getItemsInventory(params)
  return NextResponse.json(items)
}
