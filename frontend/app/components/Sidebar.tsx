"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BarChart3,
  MessageSquare,
  Building2,
  UserRound,
  Building,
} from "lucide-react";

const navigationItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Beneficiaries",
    href: "/dashboard/beneficiaries",
    icon: Users,
  },
  {
    name: "Traning",
    href: "/traning",
    icon: GraduationCap,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    name: "Complaints",
    href: "/complaint",
    icon: MessageSquare,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 flex-col bg-[#0B1730] text-white">
      {/* Branding */}
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-xl font-bold">
          w
        </div>
        <div>
          <h1 className="text-xl font-bold">Wootlab</h1>
          <p className="text-xs text-gray-400">Facilitator Portal</p>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="mt-8 flex-1 space-y-2 px-3">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}

        <div className="my-5 border-t border-white/20" />
        <Link
          href="/account"
          className="flex item-center gap-4 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white"
        >
          <Building2 size={20} />
          My Centre
        </Link>
        <Link
          href="/account"
          className="flex items-center gap-4 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white"
        >
          <UserRound size={20} />
          My Account
        </Link>
      </nav>

      {/* Assigned centre */}
      <div className="m-4 rounded-xl border border-white/20 p-4">
        <p className="text-xs text-gray-400">Digital Centre</p>
        <h2 className="mt-1 font-semibold">LG 0836</h2>
        <p className="text-xs text-gray-400">Lagos State</p>
      </div>
    </aside>
  );
}
