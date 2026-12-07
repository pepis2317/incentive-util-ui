"use client"
import { Customer, EditInvoiceRequest, GetCustomersResponse, InvoiceResponse } from "@/app/api/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Pencil } from "lucide-react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editInvoiceSchema } from "./edit-invoice-schema";
import { useRouter } from "next/navigation";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "../ui/combobox";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { toast, Toaster } from "../ui/toast";
import { Spinner } from "../ui/spinner";
import { Badge } from "../ui/badge";
import CustomCombobox from "../combobox";

export function EditInvoiceDialog({ invoice }: { invoice: InvoiceResponse }) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="icon-lg" />}>
        <Pencil />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit invoice</DialogTitle>
        </DialogHeader>
        <EditInvoiceForm
          invoice={invoice}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}

export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

function EditInvoiceForm({ invoice, onSuccess }: { invoice: InvoiceResponse, onSuccess: () => void }) {
  const [isSubmitting, setSubmitting] = useState(false)
  const [customerSearch, setCustomerSearch] = useState(invoice.customer.name)

  const router = useRouter()
  const debouncedSearch = useDebounce(customerSearch, 300)

  const form = useForm<EditInvoiceRequest>({
    resolver: zodResolver(editInvoiceSchema),
    defaultValues: {
      id: invoice.id,
      transaction_id: invoice.transaction_id,
      customer_id: invoice.customer_id,
    }
  })

  const { data: customersResponse = { customers: [] }, isFetching: customersFetching } = useQuery<GetCustomersResponse>({
    queryKey: ["customers", debouncedSearch],
    queryFn: () => fetch(`/api/customers?customer_query=${encodeURIComponent(debouncedSearch)}`).then((r) => r.json()),
    placeholderData: keepPreviousData
  })

  const isCustomersSearching = customersFetching || customerSearch != debouncedSearch

  const onValid = async (data: EditInvoiceRequest) => {
    const payload = {
      id: data.id,
      transaction_id: data.transaction_id,
      customer_id: data.customer_id
    }
    setSubmitting(true)
    try {
      const res = await fetch("/api/invoices", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error ?? "Failed to update invoice");
      }

      toast.add({
        title: "updated invoice data"
      })
      router.refresh()
      setSubmitting(false)
      onSuccess();
    } catch (e) {
      console.error(e);
      toast.add({
        title: "Update error",
        description: e instanceof Error ? e.message : "Something went wrong. Please try again.",
      });
      setSubmitting(false)
    }
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onValid)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Id</Label>
          <Input
            id="transaction_id"
            aria-invalid={!!form.formState.errors.transaction_id}
            {...form.register("transaction_id", {
              onChange: (e) => {
                e.target.value = e.target.value.toUpperCase()
              },
            })}
          />
        </div>
        <div className="space-y-2">
          <Label>Customer</Label>
          <Controller
            control={form.control}
            name="customer_id"
            render={({ field, fieldState }) => (
              <CustomCombobox
                initialSelected={invoice.customer}
                items={customersResponse.customers}
                value={field.value}
                onValueChange={(v) => {
                  field.onChange(v ?? null)
                  if (v) {
                    form.setValue("customer_id", v.id, { shouldDirty: true, shouldValidate: true })
                  }
                }}
                onBlur={field.onBlur}
                invalid={fieldState.invalid}
                onSearch={setCustomerSearch}
                isLoading={isCustomersSearching}
                getId={(c) => c.id}
                getLabel={(c) => c.name}
                renderItem={(c) => (
                  <div className="flex flex-col gap-1 items-start p-5">
                    <Badge variant="outline">{c.id}</Badge>
                    {c.name}
                  </div>
                )}
                placeholder="Select Customer"

              />
              // <Combobox
              //   items={customersResponse.customers}
              //   value={selectedCustomer}
              //   isItemEqualToValue={(a, b) => a.id === b.id}
              //   itemToStringLabel={(i) => i.name}
              //   filter={null}
              //   onValueChange={(v) => {
              //     field.onChange(v ?? null)
              //     setSelectedCustomer(v ?? null)
              //     if (v) {
              //       form.setValue("customer_id", v.id, { shouldDirty: true, shouldValidate: true })
              //     }
              //   }}
              //   onInputValueChange={(text, details) => {
              //     if (details.reason === "input-change") setCustomerSearch(text)
              //   }}
              // >
              //   <ComboboxInput
              //     placeholder="Select Item"
              //     className="w-full h-12"
              //     aria-invalid={fieldState.invalid}
              //     onBlur={field.onBlur}
              //   />
              //   <ComboboxContent>
              //     <ComboboxEmpty>
              //       {isCustomersSearching ? <Spinner /> : <span> No customers found. </span>}
              //     </ComboboxEmpty>
              //     <ComboboxList>
              //       {(i) => (
              //         <ComboboxItem className="min-h-12 flex flex-col gap-1 border items-start p-5" key={i.id} value={i}>
              //           <Badge variant="outline">
              //             {i.id}
              //           </Badge>
              //           {i.name}
              //         </ComboboxItem>
              //       )}
              //     </ComboboxList>
              //   </ComboboxContent>
              // </Combobox>
            )}
          />
        </div>
        <div className="flex justify-end">
          <Button type="submit" className="h-12" disabled={isSubmitting}>
            {isSubmitting && <Spinner />}
            {isSubmitting ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
      <Toaster />
    </FormProvider>

  )

}
