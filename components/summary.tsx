"use client"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export interface SummaryStat {
  label: string
  value: number | undefined
  extra: string | undefined
}
export function Summary({ stats }: { stats: SummaryStat[] }) {

  return (
    <div className="space-y-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
            <CardTitle className="text-2xl tabular-nums">
              {stat.value !== undefined ? `Rp.${stat.value.toLocaleString()}` : "—"}
            </CardTitle>
            {stat.extra && <CardDescription>{stat.extra}</CardDescription>}
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
