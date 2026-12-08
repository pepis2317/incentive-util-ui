"use client"
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { CreateInvoiceForm } from "@/components/invoices/create-invoice-form";
import { InvoiceModeProvider } from "@/components/invoices/invoice-mode-context";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/toast";
import { Suspense } from "react";

function CreateInvoiceSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="w-xs h-10" />
      <Skeleton className="w-lg h-10" />
      <Skeleton className="w-lg h-10" />
      <Skeleton className="w-full h-32" />
    </div>
  )
}
export default function CreateSellInInvoice() {
  return (
    <div>
      <Suspense fallback={<CreateInvoiceSkeleton />}>
        <div>
          <AppBreadcrumb />
          <InvoiceModeProvider mode="sell_in">
            <CreateInvoiceForm />
          </InvoiceModeProvider>
        </div>
      </Suspense>
      <Toaster />
    </div>
  )
}
