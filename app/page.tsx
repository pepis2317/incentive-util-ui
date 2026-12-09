import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { Suspense } from "react";
import { getHome, getInvoices } from "./api/endpoints";
import { GetInvoicesParams } from "./api/types";
import { DataTable } from "@/components/data-table";
import { Toaster } from "@/components/ui/toast";
import { invoiceColumns } from "@/components/invoices/invoice-columns";
import { TableSearch } from "@/components/table-search";
import { InvoiceDateFilter } from "@/components/invoices/filter-invoices-popover";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Summary } from "@/components/summary";

async function HomeContent({ searchParams }: { searchParams: Promise<GetInvoicesParams> }) {
  const params = await searchParams
  const summaryData = await getHome({ date: null })
  const data = await getInvoices({ ...params, type: "sell_out" })
  return (
    <div>
      <Summary initialData={summaryData} />
      <div className="space-y-2 pt-5">
        <div className="flex gap-2 w-fit">
          <InvoiceDateFilter />
          <Button className="min-w-12 h-12" type="submit" render={<Link href={`/create`} />} nativeButton={false}>
            <Plus />
            Add invoice
          </Button>
        </div>
        <TableSearch query="transaction_id_query" />
        <DataTable columns={invoiceColumns} data={data.invoices} rowCount={data.total} />
      </div>
      <Toaster />
    </div>
  )
}
function HomeSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="w-xs h-10" />
      <Skeleton className="w-md h-52" />
      <Skeleton className="w-lg h-16" />
      <Skeleton className="w-md h-52" />
    </div>
  )
}
export default function Home({ searchParams }: { searchParams: Promise<GetInvoicesParams> }) {
  return (
    <div>
      <Suspense fallback={<HomeSkeleton />}>
        <AppBreadcrumb />
        <HomeContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
