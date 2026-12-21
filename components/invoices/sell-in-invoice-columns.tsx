"use client"

import { format } from "date-fns"
import { createColumnHelper } from "@tanstack/react-table"
import { DataTableFeatures } from "../data-table-features"
import { DataTableColumnHeader } from "../data-table-column-header"
import { Button } from "../ui/button"
import { Pencil } from "lucide-react"
import Link from "next/link"
import { Invoice } from "@/app/api/types"
import { DeleteInvoiceDialog } from "./delete-invoice-dialog"
import { Badge } from "../ui/badge"


const columnHelper = createColumnHelper<DataTableFeatures, Invoice>()

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0
})

export const sellInInvoiceColumns = columnHelper.columns([
  columnHelper.accessor("invoice_code", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Invoice Code" />
    )
  }),
  columnHelper.accessor("customer_name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Customer Name" />
    ),
    size: 250
  }),
  columnHelper.display({
    header: "Status",
    cell: ({ row }) => (
      <div className="space-x-3">
        <Badge variant={row.original.status == "Unpaid" ? "destructive" : "outline"} className="font-mono">
          {row.original.status}
        </Badge>
      </div>
    )
  }),
  columnHelper.accessor("paid", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Paid" />
    ),
    cell: ({ getValue, row }) =>
      `Rp.${currencyFormatter.format(Math.round(getValue()))} / Rp.${currencyFormatter.format(Math.round(row.original.discounted_total))}`,
    size: 300,
  }),
  columnHelper.accessor("undiscounted_total", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Undiscounted Total" />
    ),
    cell: ({ getValue }) => currencyFormatter.format(getValue()),
    size: 250
  }),
  columnHelper.accessor("discounted_total", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Discounted Total" />
    ),
    cell: ({ getValue }) => currencyFormatter.format(getValue()),
    size: 250
  }),
  columnHelper.accessor("created_at", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created At" />
    ),
    cell: (info) => format(info.getValue().toLocaleString(), "LLL d, y, HH:mm")
  }),
  columnHelper.accessor("updated_at", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Updated At" />
    ),
    cell: (info) => {
      const value = info.getValue()
      return value == null ? "-" : format(value.toLocaleString(), "LLL d, y, HH:mm")
    },
  }),
  columnHelper.display({
    header: "Action",
    cell: ({ row }) => (
      <div className="space-x-3">
        <Button size="icon-lg" className="min-w-12 h-12" type="submit" render={<Link href={`/sell-in/${row.original.id}`} />} nativeButton={false}>
          <Pencil />
        </Button>
        <DeleteInvoiceDialog id={row.original.id} />
      </div>
    )
  }),
])

