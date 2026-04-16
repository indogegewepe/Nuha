import { Field, FieldLabel } from "@/components/ui/field"
import {
  Pagination as UIPagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type PatientsPaginationProps = {
  page: number
  pageCount: number
  rowsPerPage: number
  totalItems: number
  onPageChange: (page: number) => void
  onRowsPerPageChange: (value: number) => void
}

export function Pagination({
  page,
  pageCount,
  rowsPerPage,
  totalItems,
  onPageChange,
  onRowsPerPageChange,
}: PatientsPaginationProps) {
  const effectiveRowsPerPage =
    rowsPerPage === 0 ? Math.max(totalItems, 1) : rowsPerPage

  const start = totalItems === 0 ? 0 : (page - 1) * effectiveRowsPerPage + 1
  const end =
    totalItems === 0
      ? 0
      : Math.min(page * effectiveRowsPerPage, totalItems)
  const canGoPrevious = page > 1
  const canGoNext = page < pageCount

  const handleRowsPerPageChange = (value: string) => {
    onRowsPerPageChange(Number(value))
  }

  const handlePrevious = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (!canGoPrevious) {
      return
    }
    onPageChange(page - 1)
  }

  const handleNext = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (!canGoNext) {
      return
    }
    onPageChange(page + 1)
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page">Rows per page</FieldLabel>
        <Select
          value={String(rowsPerPage)}
          onValueChange={handleRowsPerPageChange}
        >
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
              <SelectItem value="0">All</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <p className="text-sm text-muted-foreground">
        {start}-{end} of {totalItems}
      </p>
      <UIPagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={handlePrevious}
              aria-disabled={!canGoPrevious}
              className={!canGoPrevious ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={handleNext}
              aria-disabled={!canGoNext}
              className={!canGoNext ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </UIPagination>
    </div>
  )
}