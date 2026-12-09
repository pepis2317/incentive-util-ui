"use client"

import { useState } from "react"
import { format, setMonth, setYear, getYear, isSameMonth } from "date-fns"
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type Props = {
  value: Date
  onChange: (month: Date) => void
}

export function MonthPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const [viewYear, setViewYear] = useState(getYear(value))

  const handleOpenChange = (next: boolean) => {
    if (next) setViewYear(getYear(value)) // reopen on the selected year
    setOpen(next)
  }

  const handleSelect = (monthIndex: number) => {
    onChange(setMonth(setYear(new Date(value), viewYear), monthIndex))
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger render={<Button size="lg" className="min-w-12 h-12" variant="outline" />}>
        <CalendarIcon />
        {format(value, "LLLL yyyy")}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => setViewYear((y) => y - 1)}>
              <ChevronLeft />
            </Button>
            <span className="text-sm font-medium">{viewYear}</span>
            <Button variant="ghost" size="icon" onClick={() => setViewYear((y) => y + 1)}>
              <ChevronRight />
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            {Array.from({ length: 12 }, (_, i) => {
              const monthDate = new Date(viewYear, i, 1)
              const selected = isSameMonth(monthDate, value)
              return (
                <Button
                  key={i}
                  variant={selected ? "default" : "ghost"}
                  onClick={() => handleSelect(i)}
                >
                  {format(monthDate, "LLL")}
                </Button>
              )
            })}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
