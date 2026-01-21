import type { Appointment, AppointmentStatus } from "../types/appointment";
const KEY = "appointments";

function read(): Appointment[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Appointment[];
  } catch {
    return [];
  }
}

function write(data: Appointment[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function uid() {
  return "A" + Date.now().toString(16) + Math.random().toString(16).slice(2);
}

export const appointmentService = {
  async list(): Promise<Appointment[]> {
    return read();
  },

  async seedIfEmpty(seed: Appointment[]) {
    const current = read();
    if (current.length === 0 && seed.length > 0) write(seed);
  },

  async create(payload: Omit<Appointment, "id">): Promise<Appointment> {
    const data = read();
    const created: Appointment = { id: uid(), ...payload };
    const next = [created, ...data];
    write(next);
    return created;
  },

  async update(id: string, payload: Partial<Omit<Appointment, "id">>): Promise<Appointment> {
    const data = read();
    const next = data.map((a) => (a.id === id ? { ...a, ...payload } : a));
    write(next);
    const updated = next.find((a) => a.id === id);
    if (!updated) throw new Error("Appointment not found");
    return updated;
  },

  async remove(id: string): Promise<void> {
    write(read().filter((a) => a.id !== id));
  },

  async setStatus(id: string, status: AppointmentStatus): Promise<Appointment> {
    return this.update(id, { status });
  },
};
