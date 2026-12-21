import { DiscountRecord, InvoiceResponse } from "@/app/api/types"
import { Card } from "../ui/card"
import { DiscountRecordsCell } from "./discount-records-cell"

export default function EditInvoiceSummary({ invoice }: { invoice: InvoiceResponse }) {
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
    <div className="flex flex-col items-end w-full space-y-4">
      <span className="flex items-start w-full border-t-2 pt-4">Summary</span>
      <Card size="sm" className="p-4 flex items-end w-full">
        <div className="w-full">
          Customer:
          <div>
            {invoice.customer.name}
          </div>
        </div>
        <div className="w-full grid grid-cols-[2fr_1fr_1fr_1fr] gap-2 border-b pb-2 text-sm font-medium">
          <div>Item</div>
          <div className="text-right">Price</div>
          <div className="text-right">Qty</div>
          <div className="text-right">Total</div>
        </div>
        {invoice.items.map((record, recordIndex) => {
          return (
            <div key={recordIndex} className="w-full border-b py-2">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center gap-2">
                <span>
                  {record.item.name}
                </span>
                <div className="text-right tabular-nums">Rp.{currencyFormatter.format(Math.round(record.price_snapshot))}</div>
                <div className="text-right tabular-nums">{record.quantity}</div>
                <div className="text-right tabular-nums">
                  Rp.{currencyFormatter.format(Math.round(record.quantity * record.price_snapshot))}
                </div>
              </div>

              {record.discounts.length > 0 && (
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center gap-2 text-sm text-muted-foreground">
                  <div className="col-span-3 flex items-center gap-2">
                    <span>Disc.</span>
                    <DiscountRecordsCell discountRecords={record.discounts} />
                  </div>
                  <div className="text-right tabular-nums">
                    {currencyFormatter.format(
                      Math.round(-(record.price_snapshot - applyDiscount(record.price_snapshot, record.discounts)) * record.quantity))
                    }
                  </div>
                </div>
              )}
            </div>
          )
        })}
        <div>
          Total: Rp.{currencyFormatter.format(calculateTotal())}
        </div>
        <div>
          Paid: Rp.{currencyFormatter.format(invoice.paid)}
        </div>
      </Card>
    </div>
  )
}
