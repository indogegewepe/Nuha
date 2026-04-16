import { ChangeEvent, FormEvent, useState } from "react"

import { useDoctors } from "@/hooks/useDoctors"
import { usePatients } from "@/hooks/usePatients"
import { useRooms } from "@/hooks/useRooms"

type AdmissionFormState = {
	name: string
	nik: string
	diagnosis: string
	admissionDate: string
	doctorId: string
	roomId: string
}

export function useAdmissionForm() {
	const { addPatient } = usePatients()
	const { doctors } = useDoctors()
	const { rooms } = useRooms()

	const [values, setValues] = useState<AdmissionFormState>(() => ({
		name: "",
		nik: "",
		diagnosis: "",
		admissionDate: "",
		doctorId: doctors[0]?.id ?? "",
		roomId: rooms[0]?.id ?? "",
	}))

	const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target
		setValues((prev) => ({ ...prev, [name]: value }))
	}

	const handleDoctorChange = (doctorId: string) => {
		setValues((prev) => ({ ...prev, doctorId }))
	}

	const handleAdmissionDateChange = (admissionDate: string) => {
		setValues((prev) => ({ ...prev, admissionDate }))
	}

	const handleRoomChange = (roomId: string) => {
		setValues((prev) => ({ ...prev, roomId }))
	}

	const resetForm = () => {
		setValues({
			name: "",
			nik: "",
			diagnosis: "",
			admissionDate: "",
			doctorId: doctors[0]?.id ?? "",
			roomId: rooms[0]?.id ?? "",
		})
	}

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		if (!values.admissionDate) {
			return false
		}

		const doctorInCharge = doctors.find((doctor) => doctor.id === values.doctorId)
		const room = rooms.find((item) => item.id === values.roomId)

		if (!doctorInCharge || !room) {
			return false
		}

		addPatient({
			name: values.name.trim(),
			nik: values.nik.trim(),
			diagnosis: values.diagnosis.trim() || undefined,
			admissionDate: values.admissionDate,
			doctorInCharge,
			room,
		})

		resetForm()
		return true
	}

	return {
		values,
		handleInputChange,
		handleDoctorChange,
		handleAdmissionDateChange,
		handleRoomChange,
		handleSubmit,
		resetForm,
	}
}
