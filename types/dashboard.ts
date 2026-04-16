import type { Patient } from "./patient"

export type PatientSortBy = "name-asc" | "name-desc" | "date-newest" | "date-oldest"
export type PatientStatusFilter = "ALL" | Patient["status"]

export type RoomRemainingFilter = "ALL" | "AVAILABLE" | "FULL"