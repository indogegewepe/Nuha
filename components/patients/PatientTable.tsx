"use client"

import { useEffect, useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Spinner } from "@/components/ui/spinner"
import { usePatients } from "@/hooks/usePatients"
import type { PatientSortBy, PatientStatusFilter } from "@/types/dashboard"
import type { Patient } from "@/types/patient"
import { Pagination } from "./Pagination"

type TableDemoProps = {
  searchQuery?: string
  sortBy?: PatientSortBy
  statusFilter?: PatientStatusFilter
}

type PatientQueryState = {
  searchQuery: string
  sortBy: PatientSortBy
  statusFilter: PatientStatusFilter
  page: number
  rowsPerPage: number
}

function getStatusLabel(status: Patient["status"]) {
  if (status === "REGISTERED") {
    return "Terdaftar"
  }

  if (status === "ADMITTED") {
    return "Rawat Inap"
  }

  return "Pulang"
}

function getStatusVariant(status: Patient["status"]) {
  if (status === "REGISTERED") {
    return "secondary" as const
  }

  if (status === "ADMITTED") {
    return "default" as const
  }

  return "secondary" as const
}

function getStatusClassName(status: Patient["status"]) {
  if (status === "DISCHARGED") {
    return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
  }

  return ""
}

export function TableDemo({
  searchQuery = "",
  sortBy = "date-newest",
  statusFilter = "ALL",
}: TableDemoProps) {
  const { patients } = usePatients()
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const normalizedQuery = searchQuery.trim()

  const [delayedQueryState, setDelayedQueryState] =
    useState<PatientQueryState>({
      searchQuery: normalizedQuery,
      sortBy,
      statusFilter,
      page,
      rowsPerPage,
    })

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedQueryState({
        searchQuery: normalizedQuery,
        sortBy,
        statusFilter,
        page,
        rowsPerPage,
      })
    }, 500)

    return () => clearTimeout(timer)
  }, [normalizedQuery, sortBy, statusFilter, page, rowsPerPage])

  const isLoading =
    delayedQueryState.searchQuery !== normalizedQuery ||
    delayedQueryState.sortBy !== sortBy ||
    delayedQueryState.statusFilter !== statusFilter ||
    delayedQueryState.page !== page ||
    delayedQueryState.rowsPerPage !== rowsPerPage

  const filteredPatients = useMemo(() => {
    const statusFiltered =
      delayedQueryState.statusFilter === "ALL"
        ? patients
        : patients.filter(
            (patient) => patient.status === delayedQueryState.statusFilter
          )

    if (!delayedQueryState.searchQuery) {
      return statusFiltered
    }

    return statusFiltered.filter((patient) => {
      const searchableText = [patient.name, patient.nik]
        .join(" ")
        .toLowerCase()

      return searchableText.includes(delayedQueryState.searchQuery)
    })
  }, [patients, delayedQueryState.searchQuery, delayedQueryState.statusFilter])

  const sortedPatients = useMemo(() => {
    const sorted = [...filteredPatients]

    if (delayedQueryState.sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name, "id"))
      return sorted
    }

    if (delayedQueryState.sortBy === "name-desc") {
      sorted.sort((a, b) => b.name.localeCompare(a.name, "id"))
      return sorted
    }

    if (delayedQueryState.sortBy === "date-oldest") {
      sorted.sort(
        (a, b) =>
          new Date(a.admissionDate).getTime() -
          new Date(b.admissionDate).getTime()
      )
      return sorted
    }

    sorted.sort(
      (a, b) =>
        new Date(b.admissionDate).getTime() - new Date(a.admissionDate).getTime()
    )
    return sorted
  }, [filteredPatients, delayedQueryState.sortBy])

  const effectiveRowsPerPage =
    delayedQueryState.rowsPerPage === 0
      ? Math.max(sortedPatients.length, 1)
      : delayedQueryState.rowsPerPage

  const pageCount = Math.max(
    1,
    Math.ceil(sortedPatients.length / effectiveRowsPerPage)
  )

  const currentPage = Math.min(delayedQueryState.page, pageCount)

  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * effectiveRowsPerPage
    return sortedPatients.slice(startIndex, startIndex + effectiveRowsPerPage)
  }, [sortedPatients, currentPage, effectiveRowsPerPage])

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage)
  }

  const handleRowsPerPageChange = (nextRowsPerPage: number) => {
    setRowsPerPage(nextRowsPerPage)
    setPage(1)
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Name</TableHead>
          <TableHead>NIK</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Diagnosis</TableHead>
          <TableHead>Admission Date</TableHead>
          <TableHead>Doctor</TableHead>
          <TableHead>Room</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={7}>
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
                <Spinner />
                Memuat data pasien...
              </div>
            </TableCell>
          </TableRow>
        ) : paginatedPatients.length > 0 ? (
          paginatedPatients.map((patient) => (
            <TableRow key={patient.id}>
              <TableCell className="font-medium">{patient.name}</TableCell>
              <TableCell>{patient.nik}</TableCell>
              <TableCell>
                <Badge
                  variant={getStatusVariant(patient.status)}
                  className={getStatusClassName(patient.status)}
                >
                  {getStatusLabel(patient.status)}
                </Badge>
              </TableCell>
              <TableCell>{patient.diagnosis}</TableCell>
              <TableCell>{patient.admissionDate}</TableCell>
              <TableCell>{patient.doctorInCharge?.name ?? "-"}</TableCell>
              <TableCell>{patient.room?.name ?? "-"}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7}>
              <Empty className="border-0 py-10">
                <EmptyHeader>
                  <EmptyTitle>Data pasien tidak ditemukan</EmptyTitle>
                  <EmptyDescription>
                    Coba ubah kata kunci pencarian atau tambah pasien baru.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={7}>
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              rowsPerPage={delayedQueryState.rowsPerPage}
              totalItems={sortedPatients.length}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
            />
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}