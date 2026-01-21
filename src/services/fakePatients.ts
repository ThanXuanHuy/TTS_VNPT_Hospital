import type { Patient } from "../types/patient";

export const fakePatients: Patient[] = [
  {
    id: "P001",
    fullName: "Nguyễn Văn A",
    phone: "0901234567",
    dob: "1995-04-12",
    gender: "MALE",
    address: "Quận 1, TP.HCM",
  },
  {
    id: "P002",
    fullName: "Trần Thị B",
    phone: "0912345678",
    dob: "1998-09-20",
    gender: "FEMALE",
    address: "Quận 3, TP.HCM",
  },
];
