"use client"

import { ChangeEvent } from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

type SearchProps = {
  placeholder?: string
  value?: string
  className?: string
  onValueChange?: (value: string) => void
}

export function Search({
  placeholder = "Type to search...",
  value,
  className,
  onValueChange,
}: SearchProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onValueChange?.(event.target.value)
  }

  return (
    <InputGroup className={className}>
      <InputGroupInput
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="secondary">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
