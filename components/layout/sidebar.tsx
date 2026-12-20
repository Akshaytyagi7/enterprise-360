
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "../config/navigation";


export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 p-6 text-white">
      {/* Application branding */}
      <h1 className="text-xl font-bold tracking-wide">
        Enterprise 360
      </h1>

      {/* Navigation */}
      <nav className="mt-6 flex flex-col gap-2">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors ${
                isActive
                  ? "bg-slate-700 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
