import type { Patient } from "../types/patient";

const KEY = "patients";

function read(): Patient[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Patient[];
  } catch {
    return [];
  }
}

function write(data: Patient[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function uid() {
  return "P" + Date.now().toString(16) + Math.random().toString(16).slice(2);
}

export const patientService = {
  async list(): Promise<Patient[]> {
    return read();
  },

  async seedIfEmpty(seed: Patient[]) {
    const current = read();
    if (current.length === 0 && seed.length > 0) write(seed);
  },

  async create(payload: Omit<Patient, "id">): Promise<Patient> {
    const data = read();
    const created: Patient = { id: uid(), ...payload };
    const next = [created, ...data];
    write(next);
    return created;
  },
};
