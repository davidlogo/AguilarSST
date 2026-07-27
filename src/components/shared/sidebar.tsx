"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  FolderOpen,
  Users,
  FileCheck,
  AlertTriangle,
  Wrench,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Calendario",
    href: "/calendar",
    icon: Calendar,
  },
  {
    label: "Actividades",
    href: "/activities",
    icon: ClipboardList,
  },
  {
    label: "Gestión Documental",
    href: "/documents",
    icon: FolderOpen,
  },
  {
    label: "Empleados",
    href: "/employees",
    icon: Users,
  },
  {
    label: "Evaluaciones",
    href: "/evaluations",
    icon: FileCheck,
  },
  {
    label: "Hallazgos",
    href: "/findings",
    icon: AlertTriangle,
  },
  {
    label: "Inspecciones",
    href: "/inspections",
    icon: Wrench,
  },
  {
    label: "Configuración",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <ShieldCheck className="size-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold leading-none">Aguilar</span>
          <span className="text-xs text-muted-foreground leading-none mt-0.5">
            SG-SST
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navigationItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              id={`nav-${item.href.replace("/", "")}`}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <p className="text-xs text-muted-foreground text-center">
          Resolución 0312 de 2019
        </p>
      </div>
    </aside>
  );
}
