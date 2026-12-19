import { z } from "zod"

export const editInvoiceSchema = z.object({
  id: z.number(),
  customer_id: z.string().min(1, "Select a customer"),
  invoice_code: z.string().min(1, "Required"),
  paid: z.number().positive(),
})

export const deleteInvoiceSchema = z.object({
  id: z.coerce.number().int().positive(),
});
