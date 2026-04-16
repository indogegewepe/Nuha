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
import { useRooms } from "@/hooks/useRooms"
import type { RoomRemainingFilter } from "@/types/dashboard"
import { Pagination } from "@/components/patients/Pagination"

type RoomTableProps = {
  searchQuery?: string
  remainingFilter?: RoomRemainingFilter
}

export function RoomTable({
  searchQuery = "",
  remainingFilter = "ALL",
}: RoomTableProps) {
  const { roomsWithRemaining } = useRooms()
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const normalizedQuery = searchQuery.trim()

  const [delayedSearchQuery, setDelayedSearchQuery] = useState(normalizedQuery)
  const [delayedRemainingFilter, setDelayedRemainingFilter] =
    useState<RoomRemainingFilter>(remainingFilter)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedSearchQuery(normalizedQuery)
      setDelayedRemainingFilter(remainingFilter)
    }, 500)

    return () => clearTimeout(timer)
  }, [normalizedQuery, remainingFilter])

  const isLoading =
    delayedSearchQuery !== normalizedQuery ||
    delayedRemainingFilter !== remainingFilter

  const filteredRooms = useMemo(() => {
    const byRemaining =
      delayedRemainingFilter === "ALL"
        ? roomsWithRemaining
        : roomsWithRemaining.filter((room) =>
            delayedRemainingFilter === "AVAILABLE"
              ? room.remaining > 0
              : room.remaining === 0
          )

    if (!delayedSearchQuery) {
      return byRemaining
    }

    return byRemaining.filter((room) => {
      const searchableText = [
        room.name,
        String(room.capacity),
        String(room.remaining),
      ]
        .join(" ")
        .toLowerCase()

      return searchableText.includes(delayedSearchQuery)
    })
  }, [roomsWithRemaining, delayedSearchQuery, delayedRemainingFilter])

  const effectiveRowsPerPage =
    rowsPerPage === 0 ? Math.max(filteredRooms.length, 1) : rowsPerPage

  const pageCount = Math.max(
    1,
    Math.ceil(filteredRooms.length / effectiveRowsPerPage)
  )
  const currentPage = Math.min(page, pageCount)

  const paginatedRooms = useMemo(() => {
    const startIndex = (currentPage - 1) * effectiveRowsPerPage
    return filteredRooms.slice(startIndex, startIndex + effectiveRowsPerPage)
  }, [filteredRooms, currentPage, effectiveRowsPerPage])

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
          <TableHead>Nama Ruangan</TableHead>
          <TableHead>Kapasitas</TableHead>
          <TableHead>Terisi</TableHead>
          <TableHead>Sisa</TableHead>
          <TableHead>Dibuat</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={5}>
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
                <Spinner />
                Memuat data ruangan...
              </div>
            </TableCell>
          </TableRow>
        ) : paginatedRooms.length > 0 ? (
          paginatedRooms.map((room) => (
            <TableRow key={room.id}>
              <TableCell className="font-medium">{room.name}</TableCell>
              <TableCell>{room.capacity}</TableCell>
              <TableCell>{room.occupied}</TableCell>
              <TableCell>
                <Badge variant={room.remaining > 0 ? "default" : "destructive"}>
                  {room.remaining}
                </Badge>
              </TableCell>
              <TableCell>{room.createdAt ?? "-"}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={5}>
              <Empty className="border-0 py-10">
                <EmptyHeader>
                  <EmptyTitle>Data ruangan tidak ditemukan</EmptyTitle>
                  <EmptyDescription>
                    Coba ubah kata kunci pencarian atau tambah ruangan baru.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={5}>
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              rowsPerPage={rowsPerPage}
              totalItems={filteredRooms.length}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
            />
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
