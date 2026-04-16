import { create } from "zustand"

import { doctors as initialDoctors } from "@/lib/mockData"
import type { Doctor } from "@/types/doctor"

type NewDoctorPayload = {
  name: string
  phone: string
  specialization: string
}

interface DoctorStore {
  doctors: Doctor[]
  addDoctor: (payload: NewDoctorPayload) => Doctor
}

export const useDoctorStore = create<DoctorStore>((set) => ({
  doctors: [...initialDoctors],
  addDoctor: (payload) => {
    const now = new Date().toISOString().slice(0, 10)

    const newDoctor: Doctor = {
      id: crypto.randomUUID(),
      name: payload.name,
      phone: payload.phone,
      specialization: payload.specialization,
      createdAt: now,
    }

    set((state) => ({
      doctors: [newDoctor, ...state.doctors],
    }))

    return newDoctor
  },
}))
