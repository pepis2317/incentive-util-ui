import { ReceiptText } from "lucide-react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../ui/card";
import { EditInvoiceDialog } from "./edit-invoice-dialog";
import { DiscountRecord, InvoiceResponse } from "@/app/api/types";
import { Separator } from "../ui/separator";
import { Label } from "../ui/label";

export function EditInvoiceCard({ invoice }: { invoice: InvoiceResponse }) {
  const currencyFormatter = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0
  })

  const applyDiscount = (price: number, discounts: DiscountRecord[]) => {
    let total = price
    discounts.forEach(discount => {
      if (discount.type == "flat") {
        total -= discount.value
      }
      else if (discount.type == "percentage") {
        total -= total * (discount.value / 100)
      }
    })
    return total
  }

  const calculateTotal = () => {
    let total = 0
    invoice.items.forEach((record) => {
      total += applyDiscount(record.price_snapshot, record.discounts) * record.quantity
    })
    return total
  }

  return (
    <div>
      <Card size="sm" className="max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ReceiptText className="size-4 text-muted-foreground" />
            Invoice info
          </CardTitle>
          <CardAction>
            <EditInvoiceDialog invoice={invoice} />
          </CardAction>
        </CardHeader>
        <Separator />
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">
              Invoice Code
            </Label>
            {invoice.invoice_code}
          </div>

          <div className="space-y-1">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">
              Customer
            </Label>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {invoice.customer.name}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">
              Paid
            </Label>
            Rp.{currencyFormatter.format(Math.round(invoice.paid))} / Rp.{currencyFormatter.format(Math.round(calculateTotal()))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

}
