"use client"
import { createColumnHelper } from "@tanstack/react-table"
import { DataTableFeatures } from "../data-table-features"
import { DataTableColumnHeader } from "../data-table-column-header"
import { InvoiceItem } from "@/app/api/types"
import { InvoiceModeProvider } from "./invoice-mode-context"
import { DeleteInvoiceItemDialog } from "./delete-invoice-item-dialog"
import { EditInvoiceItemWrapper } from "./edit-invoice-item-wrapper"

const columnHelper = createColumnHelper<DataTableFeatures, InvoiceItem>()

export const RecordColumns = columnHelper.columns([
  columnHelper.accessor("item.name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Item Name" />
    ),
    size: 180
  }),
  columnHelper.display({
    header: "Action",
    cell: ({ row }) => {
      const item = {
        item_name: row.original.item.name,
        item_id: row.original.item_id,
        quantity: row.original.quantity,
        price_snapshot: row.original.price_snapshot,
        discounts: row.original.discounts.map((discount) => ({
          id: discount.id,
          type: discount.type,
          value: discount.value,
          step: discount.step,
        })),
        discount_ids_to_delete: [],
        discounts_to_add: []
      }
      return (
        <div className="space-x-3">
          <InvoiceModeProvider mode="sell_out">
            <EditInvoiceItemWrapper item={item} invoiceItem={row.original} />
            <DeleteInvoiceItemDialog id={row.original.id} />
          </InvoiceModeProvider>
        </div>
      )
    }
  })
])
