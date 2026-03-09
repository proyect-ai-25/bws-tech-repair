"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ClipboardList, Users, Package, Settings } from "lucide-react";

const items = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Órdenes", href: "/orders", icon: ClipboardList },
  { name: "Clientes", href: "/clients", icon: Users },
  { name: "Inventario", href: "/inventory", icon: Package },
  { name: "Configuración", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 border-r border-slate-200/70 shadow-sm">
      <div className="px-6 py-6 border-b border-slate-200/70">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-600 text-white grid place-items-center font-bold shadow">
            B
          </div>
          <div>
            <div className="text-lg font-bold text-slate-800">BWS Tech Repair</div>
            <div className="text-xs text-slate-500">Panel de gestión</div>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {items.map(({ name, href, icon: Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={[
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-white shadow-sm border border-slate-200 text-slate-900"
                  : "text-slate-600 hover:bg-white/70 hover:text-slate-900",
              ].join(" ")}
            >
              <span
                className={[
                  "h-9 w-9 rounded-xl grid place-items-center border",
                  active ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200",
                ].join(" ")}
              >
                <Icon size={18} />
              </span>
              {name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}