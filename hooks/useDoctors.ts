import { useDoctorStore } from "@/store/doctorStore"

export function useDoctors() {
  const doctors = useDoctorStore((state) => state.doctors)
  const addDoctor = useDoctorStore((state) => state.addDoctor)

  return {
    doctors,
    addDoctor,
  }
}
