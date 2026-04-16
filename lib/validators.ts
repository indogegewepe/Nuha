import type {
	DoctorFormErrors,
	DoctorFormValues,
	PatientFormErrors,
	PatientFormValues,
	RoomFormErrors,
	RoomFormValues,
	ValidationErrors,
} from "@/types/forms"

function isEmpty(value: string) {
	return value.trim().length === 0
}

function hasAnyErrors<T extends string>(errors: ValidationErrors<T>) {
	return Object.values(errors).some(Boolean)
}

function isFutureDate(value: string) {
	const pickedDate = new Date(`${value}T00:00:00`)
	if (Number.isNaN(pickedDate.getTime())) {
		return true
	}

	const today = new Date()
	today.setHours(0, 0, 0, 0)

	return pickedDate.getTime() > today.getTime()
}

type ValidatePatientOptions = {
	hasDoctorOptions: boolean
	hasRoomOptions: boolean
	isSelectedRoomAvailable: boolean
}

export function validatePatientForm(
	values: PatientFormValues,
	options: ValidatePatientOptions
) {
	const errors: PatientFormErrors = {}

	if (isEmpty(values.name)) {
		errors.name = "Nama pasien wajib diisi"
	}

	const nik = values.nik.trim()
	if (!/^\d{16}$/.test(nik)) {
		errors.nik = "NIK harus 16 digit angka"
	}

	if (isEmpty(values.diagnosis)) {
		errors.diagnosis = "Diagnosa masuk wajib diisi"
	}

	if (isEmpty(values.admissionDate)) {
		errors.admissionDate = "Tanggal masuk wajib dipilih"
	} else if (isFutureDate(values.admissionDate)) {
		errors.admissionDate = "Tanggal masuk tidak boleh lebih dari hari ini"
	}

	if (!options.hasDoctorOptions || isEmpty(values.doctorId)) {
		errors.doctorId = "Dokter penanggung jawab wajib dipilih"
	}

	if (!options.hasRoomOptions || isEmpty(values.roomId)) {
		errors.roomId = "Ruangan wajib dipilih"
	} else if (!options.isSelectedRoomAvailable) {
		errors.roomId = "Ruangan penuh, pilih ruangan lain"
	}

	return {
		errors,
		isValid: !hasAnyErrors(errors),
	}
}

export function validateDoctorForm(values: DoctorFormValues) {
	const errors: DoctorFormErrors = {}

	if (isEmpty(values.name)) {
		errors.name = "Nama dokter wajib diisi"
	}

	const phone = values.phone.trim()
	if (!/^\d{10,15}$/.test(phone)) {
		errors.phone = "Nomor telepon harus 10-15 digit angka"
	}

	if (isEmpty(values.specialization)) {
		errors.specialization = "Spesialisasi wajib diisi"
	}

	return {
		errors,
		isValid: !hasAnyErrors(errors),
	}
}

export function validateRoomForm(values: RoomFormValues) {
	const errors: RoomFormErrors = {}

	if (isEmpty(values.name)) {
		errors.name = "Nama ruangan wajib diisi"
	}

	const capacity = Number(values.capacity)
	if (!Number.isInteger(capacity) || capacity < 1) {
		errors.capacity = "Kapasitas minimal 1"
	}

	return {
		errors,
		isValid: !hasAnyErrors(errors),
	}
}
