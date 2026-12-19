import { addInvoiceItem, deleteInvoiceItem, editInvoiceItem } from "../endpoints";
import { NextResponse } from "next/server";
import { ApiError } from "../client";
import { deleteInvoiceItemSchema, editInvoiceItemSchema } from "@/components/invoices/edit-invoice-item-schema";
import { addInvoiceItemSchema } from "@/components/invoices/add-invoice-item-schema";

export async function PUT(request: Request) {
  const json = await request.json()
  const parsed = editInvoiceItemSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  try {
    const response = await editInvoiceItem(parsed.data);
    return NextResponse.json(response);
  } catch (e) {
    if (e instanceof ApiError) {
      return NextResponse.json(
        { error: e.message, detail: e.detail },
        { status: e.status ?? 500 }
      );
    }
    console.error(e)
    return NextResponse.json({ error: "Failed to update customer" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const json = await request.json()
  const parsed = addInvoiceItemSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  try {
    const response = await addInvoiceItem(parsed.data);
    return NextResponse.json(response);
  } catch (e) {
    if (e instanceof ApiError) {
      return NextResponse.json(
        { error: e.message, detail: e.detail },
        { status: e.status ?? 500 }
      );
    }
    console.error(e)
    return NextResponse.json({ error: "Failed to update invoice item" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = deleteInvoiceItemSchema.safeParse({
    id: searchParams.get("id"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  try {
    const response = await deleteInvoiceItem(parsed.data.id);
    return NextResponse.json(response);
  } catch (e) {
    if (e instanceof ApiError) {
      return NextResponse.json(
        { error: e.message, detail: e.detail },
        { status: e.status ?? 500 }
      );
    }
    console.error(e);
    return NextResponse.json(
      { error: "Failed to delete invoice item" },
      { status: 500 }
    );
  }
}
