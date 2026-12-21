import { editCustomerSchema } from "@/components/customers/create-edit-customer-schema"
import { addInvoiceItemSchema } from "@/components/invoices/add-invoice-item-schema"
import { invoiceAddSchema } from "@/components/invoices/create-invoice-schema"
import { editAddItemSchema } from "@/components/invoices/edit-add-item-schema"
import { addDiscountSchema, editDiscountSchema, editInvoiceItemSchema } from "@/components/invoices/edit-invoice-item-schema"
import { editInvoiceSchema } from "@/components/invoices/edit-invoice-schema"
import { editItemSchema } from "@/components/items/create-edit-item-schema"
import z from "zod"

export type GetCustomersResponse = {
  customers: Customer[]
  total: number
  page: number
}

export type GetCustomerParams = {
  customer_query: string | null,
  page: number,
  page_size: number
}

export type Customer = {
  id: string
  name: string
  type_id: number
  created_at: Date
  updated_at: Date | null
}

export type CustomerResponse = {
  success: string
}

export type GetItemParams = {
  item_query: string | null
  page: number,
  page_size: number
}

export type Item = {
  id: string
  name: string
  quantity?: number
  type: string
  brand: string
  unit: string
  base_price: number
  sell_price: number
  created_at: Date
  updated_at: Date | null
}

export type GetItemsResponse = {
  items: Item[]
  total: number
  page: number
}

export type GetItemNameParams = {
  id: string
}

export type GetItemNameResponse = {
  item_name: string
}

export type GetCustomerNameParams = {
  id: string
}

export type GetCustomerNameResponse = {
  customer_name: string
}

export type ItemResponse = {
  success: string
}

export type GetInvoicesParams = {
  query: string | null
  type: string,
  from_date: string | null,
  to_date: string | null,
  page: number
  page_size: number
}

export type Invoice = {
  id: number,
  invoice_code: string
  status: string
  customer_name: string
  paid: number
  undiscounted_total: number
  discounted_total: number
  created_at: Date
  updated_at: Date | null
}

export type GetInvoicesResponse = {
  invoices: Invoice[]
  page: number
  total: number
}

export type InvoiceResponse = {
  id: number
  customer_id: string
  customer: Customer
  invoice_code: string
  paid: number
  status: string
  updated_at: Date | null
  created_at: Date
  items: InvoiceItem[]
  invoice_snapshots: InvoiceSnapshot[]
}

export type InvoiceItem = {
  id: number
  quantity: number
  created_at: Date
  invoice_id: number
  item_id: string
  item: Item
  price_snapshot: number
  updated_at: Date | null
  discounts: DiscountRecord[]
}

export type DiscountRecord = {
  id: number
  invoice_item_id: number
  type: string
  step: number
  value: number
  created_at: Date
  updated_at: Date | null
}

export type DiscountRecordSnapshot = {
  step: number
  invoice_item_snapshot_id: number
  type: string
  id: number
  value: number
  created_at: Date
}

export type InvoiceSnapshot = {
  id: number,
  invoice_code: string
  invoice_id: number
  paid: number
  customer_id: string
  created_at: Date
  updated_at: Date | null
  items: InvoiceItemSnapshot[]
}

export type InvoiceItemSnapshot = {
  id: number
  item_id: string
  item: Item
  quantity: number
  invoice_snapshot_id: number
  price_snapshot: number
  created_at: Date
  discount_snapshots: DiscountRecordSnapshot[]
}

export type GetInvoiceItemParams = {
  id: number
  item_query: string | null
}

export type InvoiceItemsResponse = {
  invoice: InvoiceResponse
}

export type InvoiceItemResponse = {
  success: string
}

export type GetHomeParams = {
  period: string | null
}

export type GetSummaryResponse = {
  total_sell_out_amount: number
  total_sell_out_paid: number
  total_sell_in_amount: number
  total_sell_in_paid: number
}

export type AddItemRequest = z.infer<typeof editItemSchema>
export type EditItemRequest = z.infer<typeof editItemSchema>
export type AddCustomerRequest = z.infer<typeof editCustomerSchema>
export type EditCustomerRequest = z.infer<typeof editCustomerSchema>
export type EditInvoiceRequest = z.infer<typeof editInvoiceSchema>
export type EditInvoiceItemRequest = z.infer<typeof editInvoiceItemSchema>
export type AddDiscountRow = z.infer<typeof addDiscountSchema>
export type DiscountEditRow = z.infer<typeof editDiscountSchema>
export type InvoiceAddForm = z.infer<typeof invoiceAddSchema>
export type InvoiceAddItem = InvoiceAddForm["items"][number]
export type ItemDiscount = InvoiceAddItem["discounts"][number]
export type AddInvoiceItemRequest = z.infer<typeof addInvoiceItemSchema>
export type EditAddItemModel = z.infer<typeof editAddItemSchema>
