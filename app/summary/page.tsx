"use client"
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { Suspense, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toast";
import { Skeleton } from "@/components/ui/skeleton";
import { GetSummaryResponse } from "../api/types";
import { Summary, SummaryStat } from "@/components/summary";
import { MonthPicker } from "@/components/month-picker";
import { format, startOfMonth } from "date-fns";

async function fetchSummary(month: Date): Promise<GetSummaryResponse> {
  const date = format(startOfMonth(month), "yyyy-MM-dd")
  const res = await fetch(`/api/summary?period=${date}`)
  if (!res.ok) throw new Error("Failed to load summary")
  return res.json()
}

function SummaryContent() {
  const [data, setData] = useState<GetSummaryResponse | null>()
  const [loading, setLoading] = useState(false)
  const [month, setMonth] = useState(() => startOfMonth(new Date()))
  const [error, setError] = useState<string | null>(null)
  const monthName = format(month, "LLLL yyyy")
  const stats: SummaryStat[] = [
    {
      label: `Total sell in amount in ${monthName}`, value: data?.total_sell_in_amount,
      extra: `Paid amount: Rp.${data?.total_sell_in_paid.toLocaleString()}`
    },
    {
      label: `Total sell out amount in ${monthName}`, value: data?.total_sell_out_amount,
      extra: `Paid amount: Rp.${data?.total_sell_out_paid.toLocaleString()}`
    },
    {
      label: "Gross Profit",
      value: data ? data.total_sell_out_amount - data.total_sell_in_amount : undefined,
      extra: data ? `Net: Rp.${(data.total_sell_out_paid - data.total_sell_in_amount).toLocaleString()}` : undefined
    },
  ]

  useEffect(() => {
    let ignore = false
    async function load() {
      setLoading(true)
      setError(null)

      try {
        const result = await fetchSummary(month)
        if (!ignore) setData(result)
      } catch (err) {
        if (!ignore) {
          setData(null)
          setError(err instanceof Error ? err.message : "Failed to load summary")
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()

    return () => {
      ignore = true
    }
  }, [month])


  return (
    <div>
      <div className="space-y-2">
        <MonthPicker value={month} onChange={setMonth} />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className={`grid gap-4 md:grid-cols-3 transition-opacity ${loading ? "opacity-50" : ""}`}>
          <Summary stats={stats} />
        </div>
      </div>
      <Toaster />
    </div>

  )
}

function HomeSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="w-xs h-10" />
      <Skeleton className="w-full h-52" />
      <Skeleton className="w-lg h-16" />
      <Skeleton className="w-full h-52" />
    </div>
  )
}

export default function SummaryPage() {
  return (
    <div>
      <Suspense fallback={<HomeSkeleton />}>
        <AppBreadcrumb />
        <SummaryContent />
      </Suspense>
    </div>
  );
}
