export interface Room {
  id: string;
  name: string;
  capacity: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface RoomWithRemaining extends Room {
  occupied: number;
  remaining: number;
}