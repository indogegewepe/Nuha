"use client"

import { FormEvent, useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRooms } from "@/hooks/useRooms"
import { validateRoomForm } from "@/lib/validators"
import type { RoomFormErrors } from "@/types/forms"
import { toast } from "sonner"

type RoomFormProps = {
  onSubmitted?: (roomId?: string) => void
  onCancel?: () => void
}

export function RoomForm({ onSubmitted, onCancel }: RoomFormProps) {
  const { addRoom } = useRooms()
  const [name, setName] = useState("")
  const [capacity, setCapacity] = useState("1")
  const [errors, setErrors] = useState<RoomFormErrors>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const { errors: formErrors, isValid } = validateRoomForm({
      name,
      capacity,
    })

    if (!isValid) {
      setErrors(formErrors)
      return
    }

    const newRoom = addRoom({
      name: name.trim(),
      capacity: Number(capacity),
    })

    setName("")
    setCapacity("1")
    setErrors({})
    toast.success("Data ruangan berhasil ditambahkan")
    onSubmitted?.(newRoom.id)
  }

  return (
    <form className="w-full max-w-md" onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="room-name">Nama Ruangan</FieldLabel>
          <Input
            id="room-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            placeholder="Ruang Flamboyan 404"
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="room-capacity">Kapasitas</FieldLabel>
          <Input
            id="room-capacity"
            type="number"
            value={capacity}
            onChange={(event) => {
              setCapacity(event.target.value)
              setErrors((prev) => ({ ...prev, capacity: undefined }))
            }}
          />
          <FieldError>{errors.capacity}</FieldError>
        </Field>
      </FieldGroup>
      <FieldGroup className="mt-6">
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">Tambah Ruangan</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
