"use client"

import { FormEvent, useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useDoctors } from "@/hooks/useDoctors"
import { validateDoctorForm } from "@/lib/validators"
import type { DoctorFormErrors } from "@/types/forms"
import { toast } from "sonner"

type DoctorFormProps = {
  onSubmitted?: (doctorId?: string) => void
  onCancel?: () => void
}

export function DoctorForm({ onSubmitted, onCancel }: DoctorFormProps) {
  const { addDoctor } = useDoctors()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [specialization, setSpecialization] = useState("")
  const [errors, setErrors] = useState<DoctorFormErrors>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const { errors: formErrors, isValid } = validateDoctorForm({
      name,
      phone,
      specialization,
    })

    if (!isValid) {
      setErrors(formErrors)
      return
    }

    const newDoctor = addDoctor({
      name: name.trim(),
      phone: phone.trim(),
      specialization: specialization.trim(),
    })

    setName("")
    setPhone("")
    setSpecialization("")
    setErrors({})
    toast.success("Data dokter berhasil ditambahkan")
    onSubmitted?.(newDoctor.id)
  }

  return (
    <form className="w-full max-w-md" onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="doctor-name">Nama Dokter</FieldLabel>
          <Input
            id="doctor-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            placeholder="Dr. Nama Dokter"
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="doctor-phone">Nomor Telepon</FieldLabel>
          <Input
            id="doctor-phone"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value)
              setErrors((prev) => ({ ...prev, phone: undefined }))
            }}
            placeholder="081234567890"
          />
          <FieldError>{errors.phone}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="doctor-specialization">Spesialisasi</FieldLabel>
          <Input
            id="doctor-specialization"
            value={specialization}
            onChange={(event) => {
              setSpecialization(event.target.value)
              setErrors((prev) => ({ ...prev, specialization: undefined }))
            }}
            placeholder="Penyakit Dalam"
          />
          <FieldError>{errors.specialization}</FieldError>
        </Field>
      </FieldGroup>
      <FieldGroup className="mt-6">
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">Tambah Dokter</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
