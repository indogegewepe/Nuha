import { useRoomStore } from "@/store/roomStore"
import { usePatients } from "@/hooks/usePatients"
import { useMemo } from "react"

export function useRooms() {
  const { patients } = usePatients()
  const rooms = useRoomStore((state) => state.rooms)
  const addRoom = useRoomStore((state) => state.addRoom)

  const roomsWithRemaining = useMemo(() => {
    return rooms.map((room) => {
      const occupied = patients.filter(
        (patient) =>
          patient.status === "ADMITTED" && patient.room?.id === room.id
      ).length

      const remaining = Math.max(room.capacity - occupied, 0)

      return {
        ...room,
        occupied,
        remaining,
      }
    })
  }, [rooms, patients])

  return {
    rooms,
    roomsWithRemaining,
    addRoom,
  }
}
