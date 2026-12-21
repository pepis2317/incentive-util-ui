"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { AlertTriangle } from "lucide-react"
import { DiscountRecordSnapshot, InvoiceItemSnapshot, InvoiceSnapshot } from "@/app/api/types"
import { DataTable } from "../data-table"
import { invoiceChangesColumns } from "./invoice-changes-columns"
import { format } from "date-fns"
import { Badge } from "../ui/badge"

export function InvoiceChangesButton({ changes }: { changes: InvoiceSnapshot[] }) {
  const [open, setOpen] = useState(false)
  const sortedChanges = [...changes].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )

  function applyDiscount(price: number, discounts: DiscountRecordSnapshot[]) {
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

  const calculateTotal = (items: InvoiceItemSnapshot[]) => {
    let total = 0
    items.forEach((record) => {
      total += applyDiscount(record.price_snapshot, record.discount_snapshots) * record.quantity
    })
    return total
  }

  const currencyFormatter = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0
  })

  return (
    <div className="w-full flex flex-col items-end">
      <Button className="h-12" variant="outline" onClick={() => setOpen(!open)}>
        <AlertTriangle />
        View previous changes
      </Button>
      <div className={`space-y-10 w-full mt-4 ${open ? "block" : "hidden"}`}>
        {sortedChanges.map((change, index) => (
          <div className="space-y-2" key={index}>
            <div className="space-y-2" key={index}>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">
                    Snapshot at {format(change.created_at.toLocaleString(), "LLL d, y, HH:mm")}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Badge variant="secondary" className="font-mono">
                    {change.invoice_code}
                  </Badge>
                  <Badge variant="outline" className="font-mono">
                    {change.customer_id}
                  </Badge>
                  <Badge variant="outline" className="font-mono">
                    Rp.{currencyFormatter.format(change.paid)} / Rp.{currencyFormatter.format(calculateTotal(change.items))}
                  </Badge>
                </div>
              </div>

              <DataTable
                columns={invoiceChangesColumns}
                data={change.items}
                enablePagination={false}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )

}
