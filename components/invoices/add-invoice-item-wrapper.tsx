"use client"
import { EditAddItemModel } from "@/app/api/types";
import { EditAddItemDialog } from "./edit-add-item-dialog";
import { toast } from "../ui/toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { InvoiceModeProvider } from "./invoice-mode-context";

export function AddInvoiceItemWrapper({ invoiceId }: { invoiceId: number }) {
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()
  const handleSubmit = async (item: EditAddItemModel) => {
    const payload = {
      invoice_id: invoiceId,
      item_id: item.item_id,
      price_snapshot: item.price_snapshot,
      quantity: item.quantity,
      discounts: item.discounts_to_add.map((discount) => ({
        discount_type: discount.type,
        discount_value: discount.value,
        discount_step: discount.step
      })),
    }
    setSubmitting(true)
    try {
      const res = await fetch("/api/invoice-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error ?? "Failed to add invoice item");
      }

      toast.add({
        title: "Added invoice item data"
      })
      router.refresh()
    } catch (e) {
      toast.add({
        title: "Error",
        description: e instanceof Error ? e.message : "Something went wrong. Please try again.",
      });
    }
    setSubmitting(false)
  }
  return (
    <InvoiceModeProvider mode={"sell_out"}>
      <EditAddItemDialog item={null} onSubmitAction={handleSubmit} isSubmitting={submitting} />
    </InvoiceModeProvider>
  )
}
