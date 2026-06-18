export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Appointment {
  id: string;
  studentName: string;
  phone: string;
  type: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  status: AppointmentStatus;
  note?: string;
  createdAt: string;
}

export interface StudentUser {
  id: string;
  name: string;
  studentId: string;
  college: string;
  phone: string;
  appointmentsCount: number;
  joinedAt: string;
}

export interface WeeklyTrendPoint {
  day: string;
  count: number;
}
