"use client"

import * as React from "react"
import { format } from "date-fns"
import { IconCalendarEventFilled } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type DatePickerProps = {
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
}

function toDateInputValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function DatePicker({
  value,
  onValueChange,
  placeholder = "Pick a date",
}: DatePickerProps) {
  const selectedDate = value ? new Date(`${value}T00:00:00`) : undefined

  const handleSelect = (date?: Date) => {
    if (!date) {
      onValueChange?.("")
      return
    }

    onValueChange?.(toDateInputValue(date))
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!selectedDate}
          className="w-70 justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
        >
          <IconCalendarEventFilled className="h-4 w-4" />
          {selectedDate ? format(selectedDate, "PPP") : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar mode="single" selected={selectedDate} onSelect={handleSelect} />
      </PopoverContent>
    </Popover>
  )
}