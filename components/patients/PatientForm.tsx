"use client"

import { useState } from "react"

import { DoctorForm } from "@/components/doctors/DoctorForm"
import { RoomForm } from "@/components/rooms/RoomForm"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useAdmissionForm } from "@/hooks/useAdmissionForm"
import { useDoctors } from "@/hooks/useDoctors"
import { useRooms } from "@/hooks/useRooms"
import { DatePicker } from "@/components/ui/date-picker"
import { validatePatientForm } from "@/lib/validators"
import type { PatientFormErrors } from "@/types/forms"
import { toast } from "sonner"

type PatientFormProps = {
  onSubmitted?: () => void
  onCancel?: () => void
}

export function PatientForm({ onSubmitted, onCancel }: PatientFormProps) {
  const { doctors } = useDoctors()
  const { rooms, roomsWithRemaining } = useRooms()

  const [isAddDoctorModalOpen, setIsAddDoctorModalOpen] = useState(false)
  const [isAddRoomModalOpen, setIsAddRoomModalOpen] = useState(false)
  const [errors, setErrors] = useState<PatientFormErrors>({})

  const {
    values,
    handleInputChange,
    handleAdmissionDateChange,
    handleDoctorChange,
    handleRoomChange,
    handleSubmit,
    resetForm,
  } = useAdmissionForm()

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const selectedRoom = roomsWithRemaining.find(
      (room) => room.id === selectedRoomId
    )

    const { errors: formErrors, isValid } = validatePatientForm(
      {
        name: values.name,
        nik: values.nik,
        diagnosis: values.diagnosis,
        admissionDate: values.admissionDate,
        doctorId: selectedDoctorId,
        roomId: selectedRoomId,
      },
      {
        hasDoctorOptions: doctors.length > 0,
        hasRoomOptions: selectableRooms.length > 0,
        isSelectedRoomAvailable: (selectedRoom?.remaining ?? 0) > 0,
      }
    )

    if (!isValid) {
      setErrors(formErrors)
      return
    }

    setErrors({})
    const isSuccess = handleSubmit(event)
    if (isSuccess) {
      toast.success("Data pasien berhasil ditambahkan")
      onSubmitted?.()
    }
  }

  const handleCancel = () => {
    resetForm()
    setErrors({})
    onCancel?.()
  }

  const handleDoctorCreated = (doctorId?: string) => {
    if (doctorId) {
      handleDoctorChange(doctorId)
    }
    setIsAddDoctorModalOpen(false)
  }

  const handleRoomCreated = (roomId?: string) => {
    if (roomId) {
      handleRoomChange(roomId)
    }
    setIsAddRoomModalOpen(false)
  }

  const selectedDoctorId = doctors.some((doctor) => doctor.id === values.doctorId)
    ? values.doctorId
    : ""

  const selectedRoomId = rooms.some((room) => room.id === values.roomId)
    ? values.roomId
    : ""

  const selectableRooms = roomsWithRemaining.filter(
    (room) => room.remaining > 0 || room.id === selectedRoomId
  )

  return (
    <form className="w-full max-w-sm" onSubmit={handleFormSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-name">Nama</FieldLabel>
          <Input
            id="form-name"
            name="name"
            type="text"
            placeholder="Charly van Houten"
            value={values.name}
            onChange={(event) => {
              handleInputChange(event)
              setErrors((prev) => ({ ...prev, name: undefined }))
            }}
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="form-nik">NIK</FieldLabel>
          <Input
            id="form-nik"
            name="nik"
            type="text"
            placeholder="1234567890"
            value={values.nik}
            onChange={(event) => {
              handleInputChange(event)
              setErrors((prev) => ({ ...prev, nik: undefined }))
            }}
          />
          <FieldError>{errors.nik}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="form-diagnosis">Diagnosa Masuk</FieldLabel>
          <Input
            id="form-diagnosis"
            name="diagnosis"
            type="text"
            placeholder="Flu"
            value={values.diagnosis}
            onChange={(event) => {
              handleInputChange(event)
              setErrors((prev) => ({ ...prev, diagnosis: undefined }))
            }}
          />
          <FieldError>{errors.diagnosis}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="form-admission-date">Tanggal Masuk</FieldLabel>
          <DatePicker
            value={values.admissionDate}
            onValueChange={(value) => {
              handleAdmissionDateChange(value)
              setErrors((prev) => ({ ...prev, admissionDate: undefined }))
            }}
            placeholder="Pilih tanggal masuk"
          />
          <FieldError>{errors.admissionDate}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="form-doctor">Dokter Penanggung Jawab</FieldLabel>
          <Select
            value={selectedDoctorId}
            onValueChange={(value) => {
              handleDoctorChange(value)
              setErrors((prev) => ({ ...prev, doctorId: undefined }))
            }}
          >
            <SelectTrigger id="form-doctor">
              <SelectValue placeholder="Pilih dokter" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((doctor) => (
                <SelectItem key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialization}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            variant="outline"
            className="w-fit px-0 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 hover:text-blue-800 dark:hover:text-blue-300"
            onClick={() => setIsAddDoctorModalOpen(true)}
          >
            + Tambah Dokter Baru
          </Button>
          <FieldError>{errors.doctorId}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="form-room">Ruangan</FieldLabel>
          <Select
            value={selectedRoomId}
            onValueChange={(value) => {
              handleRoomChange(value)
              setErrors((prev) => ({ ...prev, roomId: undefined }))
            }}
          >
            <SelectTrigger id="form-room">
              <SelectValue placeholder="Pilih ruangan" />
            </SelectTrigger>
            <SelectContent>
              {selectableRooms.map((room) => (
                <SelectItem key={room.id} value={room.id}>
                  {room.name} - Sisa {room.remaining}/{room.capacity}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            variant="outline"
            className="w-fit px-0 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 hover:text-blue-800 dark:hover:text-blue-300"
            onClick={() => setIsAddRoomModalOpen(true)}
          >
            + Tambah Ruangan Baru
          </Button>
          <FieldError>{errors.roomId}</FieldError>
        </Field>
      </FieldGroup>
      <FieldGroup className="mt-6">
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="submit">Submit</Button>
        </Field>
      </FieldGroup>

      <Sheet open={isAddDoctorModalOpen} onOpenChange={setIsAddDoctorModalOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Tambah Dokter</SheetTitle>
            <SheetDescription>
              Isi data dokter baru untuk langsung dipakai di form pasien.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-4">
            <DoctorForm
              onSubmitted={handleDoctorCreated}
              onCancel={() => setIsAddDoctorModalOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={isAddRoomModalOpen} onOpenChange={setIsAddRoomModalOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Tambah Ruangan</SheetTitle>
            <SheetDescription>
              Isi data ruangan baru untuk langsung dipakai di form pasien.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-4">
            <RoomForm
              onSubmitted={handleRoomCreated}
              onCancel={() => setIsAddRoomModalOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </form>
  )
}
