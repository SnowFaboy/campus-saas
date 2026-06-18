"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Locale = "zh" | "en";

const dict = {
  zh: {
    nav_overview: "概览",
    nav_appointments: "预约管理",
    nav_students: "用户管理",
    overview_title: "工作台概览",
    overview_subtitle: "今日校园服务预约情况一览",
    stat_total: "本月预约总数",
    stat_pending: "待处理预约",
    stat_completed: "已完成预约",
    stat_users: "活跃用户数",
    trend_title: "本周预约趋势",
    recent_title: "最近预约",
    view_all: "查看全部",
    appointments_title: "预约管理",
    appointments_subtitle: "查看、筛选并处理所有预约申请",
    new_appointment: "新建预约",
    search_placeholder: "搜索预约人姓名或手机号",
    filter_status_all: "全部状态",
    filter_type_all: "全部类型",
    table_student: "预约人",
    table_phone: "联系电话",
    table_type: "预约类型",
    table_date: "日期",
    table_time: "时段",
    table_status: "状态",
    table_action: "操作",
    status_pending: "待确认",
    status_confirmed: "已确认",
    status_completed: "已完成",
    status_cancelled: "已取消",
    empty_title: "没有符合条件的预约",
    empty_desc: "试试调整筛选条件，或清空搜索关键词重新查看。",
    empty_clear: "清空筛选条件",
    students_title: "用户管理",
    students_subtitle: "管理在校学生与预约记录关联信息",
    table_studentid: "学号",
    table_college: "学院",
    table_count: "累计预约次数",
    form_title: "新建预约",
    form_subtitle: "请填写以下信息完成预约登记",
    form_name: "预约人姓名",
    form_phone: "联系电话",
    form_type: "预约类型",
    form_date: "预约日期",
    form_time: "预约时段",
    form_note: "备注（选填）",
    form_submit: "提交预约",
    form_cancel: "取消",
    form_success_title: "预约提交成功",
    form_success_desc: "我们已收到您的预约申请，工作人员将尽快与您确认。",
    form_back: "返回预约列表",
    form_err_required: "此项为必填",
    form_err_phone: "请输入正确的11位手机号",
  },
  en: {
    nav_overview: "Overview",
    nav_appointments: "Appointments",
    nav_students: "Users",
    overview_title: "Workspace Overview",
    overview_subtitle: "Today's campus service appointment snapshot",
    stat_total: "Appointments this month",
    stat_pending: "Pending appointments",
    stat_completed: "Completed appointments",
    stat_users: "Active users",
    trend_title: "Weekly appointment trend",
    recent_title: "Recent appointments",
    view_all: "View all",
    appointments_title: "Appointments",
    appointments_subtitle: "View, filter and process all appointment requests",
    new_appointment: "New appointment",
    search_placeholder: "Search by name or phone",
    filter_status_all: "All statuses",
    filter_type_all: "All types",
    table_student: "Name",
    table_phone: "Phone",
    table_type: "Type",
    table_date: "Date",
    table_time: "Time",
    table_status: "Status",
    table_action: "Action",
    status_pending: "Pending",
    status_confirmed: "Confirmed",
    status_completed: "Completed",
    status_cancelled: "Cancelled",
    empty_title: "No appointments match your filters",
    empty_desc: "Try adjusting the filters, or clear the search keyword.",
    empty_clear: "Clear filters",
    students_title: "Users",
    students_subtitle: "Manage students and their appointment history",
    table_studentid: "Student ID",
    table_college: "College",
    table_count: "Total appointments",
    form_title: "New Appointment",
    form_subtitle: "Fill in the details below to book an appointment",
    form_name: "Full name",
    form_phone: "Phone number",
    form_type: "Appointment type",
    form_date: "Date",
    form_time: "Time slot",
    form_note: "Note (optional)",
    form_submit: "Submit",
    form_cancel: "Cancel",
    form_success_title: "Appointment submitted",
    form_success_desc: "We've received your request and will confirm with you shortly.",
    form_back: "Back to appointments",
    form_err_required: "This field is required",
    form_err_phone: "Please enter a valid 11-digit phone number",
  },
};

export type DictKey = keyof typeof dict.zh;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: DictKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("zh");
  const t = (key: DictKey) => dict[locale][key];
  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
