import { ArrowLeftRight, Globe, LayoutDashboard } from "lucide-react";
import Link from "next/link";

const navigationItems = [
  {
    label: "Overview",
    href: "/",
    icon: LayoutDashboard
  },
  {
    label: "Market Intelligence",
    href: "/market-intelligence",
    icon: Globe
  },
  {
    label: "Currency Intelligence",
    href: "/currency",
    icon: ArrowLeftRight
  },
];

export default function Sidebar() {
    return (
        <aside className="w-64 bg-slate-900 text-white p-6">
            <h1 className="text-xl font-bold tracking-wide">
                Enterprise 360
            </h1>
            <nav className="mt-6 flex flex-col gap-2">
                {navigationItems.map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-slate-800 hover:text-blue-300">
                    <item.icon className="w-5 h-5" />
                    {item.label}
                </Link>
                ))}
            </nav>
        </aside>
    )
}