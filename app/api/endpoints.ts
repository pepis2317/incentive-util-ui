import { api } from "./client";
import {
  AddCustomerRequest,
  AddItemRequest,
  AddInvoiceItemRequest,
  CustomerResponse,
  EditCustomerRequest,
  EditInvoiceRequest,
  EditItemRequest,
  EditInvoiceItemRequest,
  GetCustomerParams,
  GetCustomersResponse,
  GetSummaryResponse,
  GetInvoicesParams,
  GetInvoicesResponse,
  GetItemParams,
  GetItemsResponse,
  GetInvoiceItemParams,
  InvoiceResponse,
  ItemResponse,
  InvoiceAddForm,
  InvoiceItemsResponse,
  InvoiceItemResponse,
  GetHomeParams
} from "./types";

export const getCustomers = (params: GetCustomerParams) =>
  api.get<GetCustomersResponse>("/customers", { params })
export const editCustomer = (body: EditCustomerRequest) =>
  api.put<CustomerResponse>("/customers", body)
export const addCustomer = (body: AddCustomerRequest) =>
  api.post<CustomerResponse>("/customers", body)

export const getItems = (params: GetItemParams) =>
  api.get<GetItemsResponse>("/items", { params })
export const getItemsStock = (params: GetItemParams) =>
  api.get<GetItemsResponse>("/items/stock", { params })
export const addItem = (body: AddItemRequest) =>
  api.post<ItemResponse>("/items", body)
export const editItem = (body: EditItemRequest) =>
  api.put<ItemResponse>("/items", body)

export const getInvoices = (params: GetInvoicesParams) =>
  api.get<GetInvoicesResponse>("/invoices", { params })
export const getUnpaidInvoices = (params: GetInvoicesParams) =>
  api.get<GetInvoicesResponse>("/invoices/unpaid", { params })
export const editInvoiceItem = (body: EditInvoiceItemRequest) =>
  api.put<InvoiceItemResponse>("/invoices/edit-invoice-item", body)
export const addInvoiceItem = (body: AddInvoiceItemRequest) =>
  api.put<InvoiceItemResponse>("/invoices/add-invoice-item", body)
export const editInvoice = (body: EditInvoiceRequest) =>
  api.put<InvoiceResponse>("/invoices", body)
export const addInvoice = (body: InvoiceAddForm) =>
  api.post<InvoiceResponse>("/invoices", body)
export const deleteInvoiceItem = (id: number) =>
  api.delete<InvoiceItemResponse>("/invoices/delete-invoice-item", { params: { id } })
export const deleteInvoice = (id: number) =>
  api.delete<InvoiceResponse>("/invoices", { params: { id } })
export const getInvoiceItems = (params: GetInvoiceItemParams) =>
  api.get<InvoiceItemsResponse>("/invoices/detail", { params })
export const getHome = (params: GetHomeParams) =>
  api.get<GetSummaryResponse>("/reports", { params })
