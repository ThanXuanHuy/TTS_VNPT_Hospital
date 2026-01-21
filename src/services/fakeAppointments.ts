// src/data/fakeAppointments.ts
import type { Appointment } from "../types/appointment";
import { fakeDoctors } from "./fakeDoctors";

export const fakeAppointments: Appointment[] = [
  {
    id: "A001",
    date: "2026-01-19",
    time: "09:00",
    patientName: "Lê Thị Mai",
    doctorId: fakeDoctors[0].id,
    doctorName: fakeDoctors[0].fullName,
    department: fakeDoctors[0].department,
    status: "CONFIRMED",
  },
  {
    id: "A002",
    date: "2026-01-19",
    time: "10:30",
    patientName: "Phạm Văn Nam",
    doctorId: fakeDoctors[1].id,
    doctorName: fakeDoctors[1].fullName,
    department: fakeDoctors[1].department,
    status: "PENDING",
  },
];
