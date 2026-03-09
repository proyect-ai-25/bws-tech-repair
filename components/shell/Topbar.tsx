"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Mail, FileText } from "lucide-react";

const topMenu = [
  { name: "Inicio", href: "/dashboard" },
  { name: "Órdenes", href: "/orders" },
  { name: "Clientes", href: "/clients" },
  { name: "Inventario", href: "/inventory" },
  { name: "Reportes", href: "/reports" },
];

export function Topbar() {
  const pathname = usePathname();

  return (
    <header className="h-20 px-6 flex items-center justify-between bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white shadow-lg">
      <div className="flex items-center gap-8">
        <nav className="hidden md:flex items-center gap-2">
          {topMenu.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "px-4 py-2 rounded-xl text-sm font-semibold transition",
                  active
                    ? "bg-white/18 border border-white/20 backdrop-blur"
                    : "text-white/85 hover:bg-white/12 hover:border hover:border-white/15",
                ].join(" ")}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <TopIcon><FileText size={18} /></TopIcon>
        <TopIcon><Mail size={18} /></TopIcon>
        <TopIcon badge="2"><Bell size={18} /></TopIcon>

        <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md rounded-2xl px-3 py-2 border border-white/20">
          <div className="h-8 w-8 rounded-full bg-white/90" />
          <div className="text-sm font-semibold">Carlos</div>
          <span className="opacity-80">▾</span>
        </div>
      </div>
    </header>
  );
}

function TopIcon({ children, badge }: { children: React.ReactNode; badge?: string }) {
  return (
    <div className="relative h-10 w-10 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 grid place-items-center hover:bg-white/25 transition">
      {children}
      {badge ? (
        <span className="absolute -top-1 -right-1 text-[10px] bg-red-500 text-white rounded-full px-1.5 py-0.5">
          {badge}
        </span>
      ) : null}
    </div>
  );
}