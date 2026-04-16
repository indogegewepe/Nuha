import { usePatientStore } from "@/store/patientStore"

export function usePatients() {
	const patients = usePatientStore((state) => state.patients)
	const addPatient = usePatientStore((state) => state.addPatient)

	return {
		patients,
		addPatient,
	}
}
