import { Room } from "./room";
import { Doctor } from "./doctor";
  
export interface Patient {
  id: string;
  name: string;
  nik: string;
  diagnosis?: string;
  admissionDate: string;
  doctorInCharge?: Doctor;
  room?: Room;
  status: "REGISTERED" | "ADMITTED" | "DISCHARGED";
  createdAt?: string;
  updatedAt?: string;
}