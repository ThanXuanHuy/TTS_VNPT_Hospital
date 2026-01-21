// src/types/appointment.ts

export type AppointmentStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface Appointment {
  id: string;
  date: string;
  time: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  status: AppointmentStatus;
}

// map label tiếng Việt
export const APPOINTMENT_STATUS_LABEL: Record<AppointmentStatus, string> = {
  PENDING: "Đang chờ xử lý",
  CONFIRMED: "Đã xác nhận",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã huỷ",
};

// map màu
export const APPOINTMENT_STATUS_COLOR: Record<AppointmentStatus, string> = {
  PENDING: "orange",
  CONFIRMED: "blue",
  COMPLETED: "green",
  CANCELLED: "red",
};

// dùng cho Select
export const APPOINTMENT_STATUS_OPTIONS = [
  { value: "PENDING", label: "Đang chờ xử lý" },
  { value: "CONFIRMED", label: "Đã xác nhận" },
  { value: "COMPLETED", label: "Hoàn thành" },
  { value: "CANCELLED", label: "Đã huỷ" },
];