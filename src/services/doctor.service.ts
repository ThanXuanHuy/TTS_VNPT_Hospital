import type { Doctor } from "../types/doctor";

const KEY = "doctors";

function read(): Doctor[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Doctor[];
  } catch {
    return [];
  }
}

function write(data: Doctor[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function uid() {
  return "D" + Date.now().toString(16) + Math.random().toString(16).slice(2);
}

export const doctorService = {
  async list(): Promise<Doctor[]> {
    return read();
  },

  async seedIfEmpty(seed: Doctor[]) {
    const current = read();
    if (current.length === 0 && seed.length > 0) write(seed);
  },

  async create(payload: Omit<Doctor, "id">): Promise<Doctor> {
    const data = read();
    const created: Doctor = { id: uid(), ...payload };
    const next = [created, ...data];
    write(next);
    return created;
  },

  async update(id: string, payload: Partial<Omit<Doctor, "id">>): Promise<Doctor> {
    const data = read();
    const next = data.map((d) => (d.id === id ? { ...d, ...payload } : d));
    write(next);
    const updated = next.find((d) => d.id === id);
    if (!updated) throw new Error("Doctor not found");
    return updated;
  },

  async remove(id: string): Promise<void> {
    write(read().filter((d) => d.id !== id));
  },
};
