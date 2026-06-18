import { Appointment, StudentUser, WeeklyTrendPoint } from "./types";

export const appointmentTypes = ["心理咨询", "学业辅导", "场地预约", "设备借用", "证明开具"];

const names = [
  "王梓涵", "李欣然", "张子轩", "刘雨桐", "陈思远",
  "杨明哲", "赵雅静", "孙浩然", "周宇航", "吴佳怡",
  "郑天乐", "黄诗琪", "马俊杰", "朱晓彤", "胡子涵",
];

const colleges = ["计算机与信息学院", "电子信息学院", "环境学院", "商学院", "海洋学院"];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function dateOffset(daysFromToday: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const statuses: Appointment["status"][] = ["pending", "confirmed", "completed", "cancelled"];
const timeSlots = ["09:00-09:30", "10:00-10:30", "13:30-14:00", "15:00-15:30", "16:30-17:00"];

export const mockAppointments: Appointment[] = Array.from({ length: 28 }).map((_, i) => {
  const status = statuses[i % statuses.length];
  return {
    id: `APT-${1000 + i}`,
    studentName: names[i % names.length],
    phone: `138${(10000000 + i * 137).toString().slice(0, 8)}`,
    type: appointmentTypes[i % appointmentTypes.length],
    date: dateOffset(i % 10 - 4),
    timeSlot: timeSlots[i % timeSlots.length],
    status,
    note: i % 5 === 0 ? "需要提前15分钟到场，携带学生证。" : undefined,
    createdAt: dateOffset(-(i % 14) - 1),
  };
});

export const mockStudents: StudentUser[] = names.map((name, i) => ({
  id: `STU-${2000 + i}`,
  name,
  studentId: `2022${(10000 + i * 31).toString().slice(0, 5)}`,
  college: colleges[i % colleges.length],
  phone: `139${(20000000 + i * 211).toString().slice(0, 8)}`,
  appointmentsCount: 1 + ((i * 3) % 9),
  joinedAt: dateOffset(-200 - i * 9),
}));

export const weeklyTrend: WeeklyTrendPoint[] = [
  { day: "周一", count: 12 },
  { day: "周二", count: 18 },
  { day: "周三", count: 9 },
  { day: "周四", count: 21 },
  { day: "周五", count: 26 },
  { day: "周六", count: 14 },
  { day: "周日", count: 7 },
];
