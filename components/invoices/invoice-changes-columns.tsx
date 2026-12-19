"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { DataTableFeatures } from "../data-table-features"
import { DataTableColumnHeader } from "../data-table-column-header"
import { InvoiceItemSnapshot } from "@/app/api/types"
import { DiscountRecordsCell } from "./discount-records-cell"

const columnHelper = createColumnHelper<DataTableFeatures, InvoiceItemSnapshot>()

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0
})

export const invoiceChangesColumns = columnHelper.columns([
  columnHelper.accessor("item.name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Item" />
    )
  }),
  columnHelper.accessor("price_snapshot", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Price Snapshot" />
    ),
    cell: ({ getValue }) => currencyFormatter.format(getValue()),
  }),
  columnHelper.accessor("quantity", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Quantity" />
    )
  }),
  columnHelper.accessor("discount_snapshots", {
    id: "discount_snapshots",
    header: "Discounts",
    cell: ({ row }) => {
      const mapped = row.original.discount_snapshots.map((snapshot) => ({
        id: snapshot.id,
        invoice_item_id: -1,
        type: snapshot.type,
        step: snapshot.step,
        value: snapshot.value,
        created_at: snapshot.created_at,
        updated_at: null
      }))
      return (
        <DiscountRecordsCell discountRecords={mapped} />
      )
    },
  }),
])

