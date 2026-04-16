import { create } from "zustand"

import { rooms as initialRooms } from "@/lib/mockData"
import type { Room } from "@/types/room"

type NewRoomPayload = {
  name: string
  capacity: number
}

interface RoomStore {
  rooms: Room[]
  addRoom: (payload: NewRoomPayload) => Room
}

export const useRoomStore = create<RoomStore>((set) => ({
  rooms: [...initialRooms],
  addRoom: (payload) => {
    const now = new Date().toISOString().slice(0, 10)

    const newRoom: Room = {
      id: crypto.randomUUID(),
      name: payload.name,
      capacity: payload.capacity,
      createdAt: now,
    }

    set((state) => ({
      rooms: [newRoom, ...state.rooms],
    }))

    return newRoom
  },
}))
