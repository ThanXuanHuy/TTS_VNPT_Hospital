import type { Doctor } from "../types/doctor";

export const fakeDoctors: Doctor[] = [
  {
    id: "D001",
    fullName: "Nguyễn Văn A",
    department: "Thần kinh",
    phone: "0901 111 222",
    email: "a@hospital.com",
    status: "ACTIVE",
  },
  {
    id: "D002",
    fullName: "Trần Thị B",
    department: "Tim mạch",
    phone: "0902 333 444",
    email: "b@hospital.com",
    status: "INACTIVE",
  },
];
