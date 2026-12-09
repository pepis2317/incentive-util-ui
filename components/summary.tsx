"use client"

import { useEffect, useRef, useState } from "react"
import { format, startOfMonth } from "date-fns"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MonthPicker } from "@/components/month-picker"
import { GetHomeResponse } from "@/app/api/types"

async function fetchSummary(month: Date): Promise<GetHomeResponse> {
  const date = format(startOfMonth(month), "yyyy-MM-dd")
  const res = await fetch(`/api/summary?date=${date}`)
  if (!res.ok) throw new Error("Failed to load summary")
  return res.json()
}

export function Summary({ initialData }: { initialData: GetHomeResponse }) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()))
  const [data, setData] = useState<GetHomeResponse>(initialData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const requestId = useRef(0)

  async function load(target: Date) {
    const id = ++requestId.current
    setLoading(true)
    setError(null)
    try {
      const res = await fetchSummary(target)
      if (id === requestId.current) setData(res)
    } catch {
      if (id === requestId.current) setError("Couldn't load the summary. Try again.")
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }

  function handleMonthChange(next: Date) {
    setMonth(next)
    load(next)
  }

  const monthName = format(month, "LLLL yyyy")

  const stats = [
    { label: `Total sell in amount in ${monthName}`, value: data?.total_sell_in_amount },
    { label: `Total sell out amount in ${monthName}`, value: data?.total_sell_out_amount },
    {
      label: "Profit",
      value: data ? data.total_sell_out_amount - data.total_sell_in_amount : undefined,
    },
  ]

  return (
    <div className="mb-5 space-y-4">
      <MonthPicker value={month} onChange={handleMonthChange} />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className={`grid gap-4 md:grid-cols-3 transition-opacity ${loading ? "opacity-50" : ""}`}>
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {stat.value !== undefined ? `Rp.${stat.value.toLocaleString()}` : "—"}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
