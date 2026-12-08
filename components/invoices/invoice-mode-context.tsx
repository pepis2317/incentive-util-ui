import { createContext, ReactNode, useContext } from "react"

export type InvoiceMode = "sell_in" | "sell_out"

const InvoiceModeContext = createContext<InvoiceMode | null>(null)

export function InvoiceModeProvider({ mode, children }: { mode: InvoiceMode, children: ReactNode }) {
  return <InvoiceModeContext.Provider value={mode}>{children}</InvoiceModeContext.Provider>
}

export function useInvoiceMode() {
  const mode = useContext(InvoiceModeContext)
  if (!mode) throw new Error("useInvoiceMode must be inside InvoiceModeProvider")
  return mode
}
