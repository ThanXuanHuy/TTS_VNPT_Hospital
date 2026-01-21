export type Gender = "MALE" | "FEMALE" | "OTHER";

export type Patient = {
  id: string;
  fullName: string;
  phone: string;
  dob: string;        // YYYY-MM-DD
  gender: Gender;
  address?: string;
};

export const GENDER_LABEL: Record<Gender, string> = {
  MALE: "Nam",
  FEMALE: "Nữ",
  OTHER: "Khác",
};
