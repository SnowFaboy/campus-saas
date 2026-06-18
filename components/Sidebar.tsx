"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarCheck, Users, GraduationCap } from "lucide-react";
import { useLocale } from "@/lib/i18n";

const navItems = [
  { href: "/", icon: LayoutDashboard, key: "nav_overview" as const },
  { href: "/appointments", icon: CalendarCheck, key: "nav_appointments" as const },
  { href: "/students", icon: Users, key: "nav_students" as const },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-ink-100 bg-white md:flex">
      <div className="flex h-16 items-center gap-2 border-b border-ink-100 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-800 text-white">
          <GraduationCap size={18} />
        </div>
        <span className="font-display text-[15px] font-bold text-ink-800">CampusOps</span>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-ink-800 text-white"
                  : "text-ink-600 hover:bg-ink-50 hover:text-ink-800"
              }`}
            >
              <Icon size={17} />
              {t(item.key)}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-ink-100 p-4 text-xs text-ink-400">
        CampusOps Demo · v0.1
      </div>
    </aside>
  );
}
