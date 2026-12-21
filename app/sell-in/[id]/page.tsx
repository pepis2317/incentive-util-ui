import { getInvoiceItems } from "@/app/api/endpoints"
import { GetInvoiceItemParams } from "@/app/api/types"
import { AppBreadcrumb } from "@/components/app-breadcrumb"
import { DataTable } from "@/components/data-table"
import { AddInvoiceItemWrapper } from "@/components/invoices/add-invoice-item-wrapper"
import { EditInvoiceCard } from "@/components/invoices/edit-invoice-card"
import { SellInRecordColumns } from "@/components/invoices/edit-invoice-item-sell-in-columns"
import EditInvoiceSummary from "@/components/invoices/edit-invoice-summary"
import { InvoiceChangesButton } from "@/components/invoices/invoice-changes-button"
import { Skeleton } from "@/components/ui/skeleton"
import { Toaster } from "@/components/ui/toast"
import { Suspense } from "react"


async function InvoiceContent({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<GetInvoiceItemParams> }) {
  const { id } = await params
  const idNumber = Number(id)
  const query = await searchParams
  const data = await getInvoiceItems({ ...query, id: idNumber })
  return (
    <div className="space-y-4">
      <EditInvoiceCard invoice={data.invoice} />
      <div className="space-y-4">
        <DataTable columns={SellInRecordColumns} data={data.invoice.items} enablePagination={false} />
        <AddInvoiceItemWrapper invoiceId={idNumber} />
        {data.invoice.items.length > 0 && (
          <EditInvoiceSummary invoice={data.invoice} />
        )}
        {data.invoice.invoice_snapshots.length > 0 && (
          <InvoiceChangesButton changes={data.invoice.invoice_snapshots} />
        )}
      </div>
      <Toaster />
    </div>
  )
}

function EditInvoiceSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="w-xs h-10" />
      <Skeleton className="w-xs h-32" />
      <Skeleton className="w-full h-32" />
    </div>
  )
}

export default async function EditInvoice({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<GetInvoiceItemParams> }) {
  return (
    <div>
      <Suspense fallback={<EditInvoiceSkeleton />}>
        <AppBreadcrumb />
        <InvoiceContent params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  )
}
