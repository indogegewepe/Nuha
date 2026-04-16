'use client'

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import {
  IconBed,
  IconLayoutDashboardFilled,
  IconMoon,
  IconStethoscope,
  IconSun,
  IconUsers,
  IconArrowLeft
} from "@tabler/icons-react"

import { DoctorForm } from "@/components/doctors/DoctorForm"
import { DoctorTable } from "@/components/doctors/DoctorTable"
import { PatientForm } from "@/components/patients/PatientForm"
import { Search } from "@/components/patients/Search"
import { TableDemo } from "@/components/patients/PatientTable"
import { RoomForm } from "@/components/rooms/RoomForm"
import { RoomTable } from "@/components/rooms/RoomTable"
import type {
  PatientSortBy,
  PatientStatusFilter,
  RoomRemainingFilter,
} from "@/types/dashboard"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

type DashboardView = "patients" | "doctors" | "rooms"

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme()

  const [view, setView] = useState<DashboardView>("patients")

  const [patientMode, setPatientMode] = useState<"list" | "form">("list")
  const [doctorMode, setDoctorMode] = useState<"list" | "form">("list")
  const [roomMode, setRoomMode] = useState<"list" | "form">("list")

  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("")
  const [patientSortBy, setPatientSortBy] =
    useState<PatientSortBy>("date-newest")
  const [patientStatusFilter, setPatientStatusFilter] =
    useState<PatientStatusFilter>("ALL")
  const [doctorSearchQuery, setDoctorSearchQuery] = useState("")
  const [debouncedDoctorSearchQuery, setDebouncedDoctorSearchQuery] = useState("")
  const [roomSearchQuery, setRoomSearchQuery] = useState("")
  const [debouncedRoomSearchQuery, setDebouncedRoomSearchQuery] = useState("")
  const [roomRemainingFilter, setRoomRemainingFilter] =
    useState<RoomRemainingFilter>("ALL")

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery)
    }, 500)

    return () => clearTimeout(timeout)
  }, [searchQuery])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedDoctorSearchQuery(doctorSearchQuery)
    }, 500)

    return () => clearTimeout(timeout)
  }, [doctorSearchQuery])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedRoomSearchQuery(roomSearchQuery)
    }, 500)

    return () => clearTimeout(timeout)
  }, [roomSearchQuery])

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const renderPatients = () => {
    if (patientMode === "list") {
      return (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold">Data Pasien</h1>
              <Search
                className="w-full md:w-85"
                placeholder="Cari pasien"
                value={searchQuery}
                onValueChange={setSearchQuery}
              />
              <Select
                value={patientStatusFilter}
                onValueChange={(value) =>
                  setPatientStatusFilter(value as PatientStatusFilter)
                }
              >
                <SelectTrigger className="w-full md:w-55">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Semua Status</SelectItem>
                  <SelectItem value="REGISTERED">Terdaftar</SelectItem>
                  <SelectItem value="ADMITTED">Rawat Inap</SelectItem>
                  <SelectItem value="DISCHARGED">Pulang</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={patientSortBy}
                onValueChange={(value) => setPatientSortBy(value as PatientSortBy)}
              >
                <SelectTrigger className="w-full md:w-55">
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-newest">Tanggal Masuk Terbaru</SelectItem>
                  <SelectItem value="date-oldest">Tanggal Masuk Terlama</SelectItem>
                  <SelectItem value="name-asc">Nama A-Z</SelectItem>
                  <SelectItem value="name-desc">Nama Z-A</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full md:w-35" onClick={() => setPatientMode("form")}>Tambah Pasien</Button>
          </div>
          <TableDemo
            searchQuery={debouncedSearchQuery}
            sortBy={patientSortBy}
            statusFilter={patientStatusFilter}
          />
        </section>
      )
    }

    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Form Pasien</h1>
          <Button variant="outline" className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/60 hover:text-red-900 dark:hover:text-red-300" onClick={() => setPatientMode("list")}>
            <IconArrowLeft />
            Kembali ke List
          </Button>
        </div>
        <PatientForm
          onSubmitted={() => setPatientMode("list")}
          onCancel={() => setPatientMode("list")}
        />
      </section>
    )
  }

  const renderDoctors = () => {
    if (doctorMode === "list") {
      return (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold">Data Dokter</h1>
              <Search
                className="w-full md:w-85"
                placeholder="Cari dokter"
                value={doctorSearchQuery}
                onValueChange={setDoctorSearchQuery}
              />
            </div>
            <Button className="w-full md:w-35" onClick={() => setDoctorMode("form")}>Tambah Dokter</Button>
          </div>
          <DoctorTable searchQuery={debouncedDoctorSearchQuery} />
        </section>
      )
    }

    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Form Dokter</h1>
          <Button variant="outline" className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/60 hover:text-red-900 dark:hover:text-red-300" onClick={() => setDoctorMode("list")}>
            <IconArrowLeft />
            Kembali ke List
          </Button>
        </div>
        <DoctorForm
          onSubmitted={() => setDoctorMode("list")}
          onCancel={() => setDoctorMode("list")}
        />
      </section>
    )
  }

  const renderRooms = () => {
    if (roomMode === "list") {
      return (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold">Data Ruangan</h1>
              <Search
                className="w-full md:w-85"
                placeholder="Cari ruangan"
                value={roomSearchQuery}
                onValueChange={setRoomSearchQuery}
              />
              <div className="flex w-full flex-wrap items-center gap-2 md:w-auto">
                <Select
                  value={roomRemainingFilter}
                  onValueChange={(value) =>
                    setRoomRemainingFilter(value as RoomRemainingFilter)
                  }
                >
                  <SelectTrigger className="w-full md:w-45">
                    <SelectValue placeholder="Filter sisa ruangan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">Semua Ruangan</SelectItem>
                    <SelectItem value="AVAILABLE">Masih Tersisa</SelectItem>
                    <SelectItem value="FULL">Penuh</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button className="w-full md:w-35" onClick={() => setRoomMode("form")}>Tambah Ruangan</Button>
          </div>
          <RoomTable
            searchQuery={debouncedRoomSearchQuery}
            remainingFilter={roomRemainingFilter}
          />
        </section>
      )
    }

    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Form Ruangan</h1>
          <Button variant="outline" className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/60 hover:text-red-900 dark:hover:text-red-300" onClick={() => setRoomMode("list")}>
            <IconArrowLeft />
            Kembali ke List
          </Button>
        </div>
        <RoomForm
          onSubmitted={() => setRoomMode("list")}
          onCancel={() => setRoomMode("list")}
        />
      </section>
    )
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <Button
            type="button"
            variant="ghost"
            className="h-8 justify-start px-2 group-data-[collapsible=icon]:justify-center"
            onClick={() => setView("patients")}
          >
            <IconLayoutDashboardFilled />
            <span className="group-data-[collapsible=icon]:hidden">
              Nuha Dashboard
            </span>
          </Button>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={view === "patients"}
                    onClick={() => setView("patients")}
                  >
                    <IconUsers />
                    <span>Pasien</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={view === "doctors"}
                    onClick={() => setView("doctors")}
                  >
                    <IconStethoscope />
                    <span>Dokter</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={view === "rooms"}
                    onClick={() => setView("rooms")}
                  >
                    <IconBed />
                    <span>Ruangan</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <div className="ml-auto">
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
            >
              <IconSun className="hidden dark:block" />
              <IconMoon className="block dark:hidden" />
            </Button>
          </div>
        </div>

        <main className="space-y-8 p-6">
          {view === "patients" && renderPatients()}
          {view === "doctors" && renderDoctors()}
          {view === "rooms" && renderRooms()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
