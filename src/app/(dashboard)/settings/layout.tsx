"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Building2, Palette, User, Tag, BriefcaseBusiness } from "lucide-react";

const sidebarNavItems = [
  {
    title: "Empresa",
    href: "/settings/company",
    icon: Building2,
  },
  {
    title: "Identidad Visual",
    href: "/settings/branding",
    icon: Palette,
  },
  {
    title: "Etiquetas",
    href: "/settings/tags",
    icon: Tag,
  },
  {
    title: "Cargos",
    href: "/settings/jobs",
    icon: BriefcaseBusiness,
  },
  {
    title: "Mi Cuenta",
    href: "/settings/account",
    icon: User,
  },
];

interface SettingsLayoutProps {
  children: React.ReactNode;
}

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="space-y-6 pb-16 md:block">
      <div className="space-y-0.5">
        <h2 className="text-2xl font-bold tracking-tight">Configuración</h2>
        <p className="text-muted-foreground">
          Administra la información de tu empresa y preferencias de la cuenta.
        </p>
      </div>
      <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 lg:space-x-12">
        <aside className="-mx-4 lg:mx-0 lg:w-1/5">
          <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1">
            {sidebarNavItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex w-50 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-color",
                    isActive
                      ? "bg-primary/10 text-primary hover:bg-primary/20"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="flex-1 lg:max-w-3xl">{children}</div>
      </div>
    </div>
  );
}
