"use client"

import { useEffect, useMemo, useState } from "react"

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
import { useDoctors } from "@/hooks/useDoctors"
import { Pagination } from "@/components/patients/Pagination"

type DoctorTableProps = {
  searchQuery?: string
}

export function DoctorTable({ searchQuery = "" }: DoctorTableProps) {
  const { doctors } = useDoctors()
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const normalizedQuery = searchQuery.trim()

  const [delayedSearchQuery, setDelayedSearchQuery] = useState(normalizedQuery)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedSearchQuery(normalizedQuery)
    }, 500)

    return () => clearTimeout(timer)
  }, [normalizedQuery])

  const isLoading = delayedSearchQuery !== normalizedQuery

  const filteredDoctors = useMemo(() => {
    if (!delayedSearchQuery) {
      return doctors
    }

    return doctors.filter((doctor) => {
      const searchableText = [doctor.name, doctor.phone, doctor.specialization]
        .join(" ")
        .toLowerCase()

      return searchableText.includes(delayedSearchQuery)
    })
  }, [doctors, delayedSearchQuery])

  const effectiveRowsPerPage =
    rowsPerPage === 0 ? Math.max(filteredDoctors.length, 1) : rowsPerPage

  const pageCount = Math.max(
    1,
    Math.ceil(filteredDoctors.length / effectiveRowsPerPage)
  )
  const currentPage = Math.min(page, pageCount)

  const paginatedDoctors = useMemo(() => {
    const startIndex = (currentPage - 1) * effectiveRowsPerPage
    return filteredDoctors.slice(startIndex, startIndex + effectiveRowsPerPage)
  }, [filteredDoctors, currentPage, effectiveRowsPerPage])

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
          <TableHead>Nama Dokter</TableHead>
          <TableHead>Telepon</TableHead>
          <TableHead>Spesialisasi</TableHead>
          <TableHead>Dibuat</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={4}>
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
                <Spinner />
                Memuat data dokter...
              </div>
            </TableCell>
          </TableRow>
        ) : paginatedDoctors.length > 0 ? (
          paginatedDoctors.map((doctor) => (
            <TableRow key={doctor.id}>
              <TableCell className="font-medium">{doctor.name}</TableCell>
              <TableCell>{doctor.phone}</TableCell>
              <TableCell>{doctor.specialization}</TableCell>
              <TableCell>{doctor.createdAt ?? "-"}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4}>
              <Empty className="border-0 py-10">
                <EmptyHeader>
                  <EmptyTitle>Data dokter tidak ditemukan</EmptyTitle>
                  <EmptyDescription>
                    Coba ubah kata kunci pencarian atau tambah dokter baru.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={4}>
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              rowsPerPage={rowsPerPage}
              totalItems={filteredDoctors.length}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
            />
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
