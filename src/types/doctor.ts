export type DoctorStatus = "ACTIVE" | "INACTIVE";

export type Doctor = {
  id: string;
  fullName: string;
  department: string;
  phone: string;
  email: string;
  status: DoctorStatus;
};

export const DOCTOR_STATUS_LABEL: Record<DoctorStatus, string> = {
  ACTIVE: "Đang hoạt động",
  INACTIVE: "Ngưng hoạt động",
};

export const DOCTOR_STATUS_COLOR: Record<DoctorStatus, string> = {
  ACTIVE: "green",
  INACTIVE: "red",
};

export const DOCTOR_STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Đang hoạt động" },
  { value: "INACTIVE", label: "Ngưng hoạt động" },
];
