export type ValidationErrors<T extends string> = Partial<Record<T, string>>

export type PatientFormValues = {
  name: string
  nik: string
  diagnosis: string
  admissionDate: string
  doctorId: string
  roomId: string
}

export type PatientFormErrorKey = keyof PatientFormValues
export type PatientFormErrors = ValidationErrors<PatientFormErrorKey>

export type DoctorFormValues = {
  name: string
  phone: string
  specialization: string
}

export type DoctorFormErrorKey = keyof DoctorFormValues
export type DoctorFormErrors = ValidationErrors<DoctorFormErrorKey>

export type RoomFormValues = {
  name: string
  capacity: string
}

export type RoomFormErrorKey = keyof RoomFormValues
export type RoomFormErrors = ValidationErrors<RoomFormErrorKey>