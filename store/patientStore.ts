import { create } from "zustand"

import { patients as initialPatients } from "@/lib/mockData"
import type { Patient } from "@/types/patient"

type NewPatientPayload = {
	name: string
	nik: string
	diagnosis?: string
	admissionDate: string
	doctorInCharge: NonNullable<Patient["doctorInCharge"]>
	room: NonNullable<Patient["room"]>
}

interface PatientStore {
	patients: Patient[]
	addPatient: (payload: NewPatientPayload) => void
}

export const usePatientStore = create<PatientStore>((set) => ({
	patients: [...initialPatients],
	addPatient: (payload) =>
		set((state) => {
			const now = new Date().toISOString().slice(0, 10)

			const newPatient: Patient = {
				id: crypto.randomUUID(),
				name: payload.name,
				nik: payload.nik,
				diagnosis: payload.diagnosis,
				admissionDate: payload.admissionDate,
				status: "ADMITTED",
				doctorInCharge: payload.doctorInCharge,
				room: payload.room,
				createdAt: now,
			}

			return {
				patients: [newPatient, ...state.patients],
			}
		}),
}))

export type { NewPatientPayload }
