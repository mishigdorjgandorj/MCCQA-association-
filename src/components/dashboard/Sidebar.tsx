"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections: { title: string; items: { href: string; label: string; icon: string }[] }[] = [
  {
    title: "Үндсэн",
    items: [
      { href: "/dashboard", label: "Хяналтын самбар", icon: "🏠" },
      { href: "/dashboard/projects", label: "Төслүүд", icon: "📋" },
      { href: "/dashboard/standards", label: "Стандартууд", icon: "📐" },
    ],
  },
  {
    title: "Бүтээгдэхүүн",
    items: [
      { href: "/dashboard/terminology", label: "Нэр томьёо", icon: "🔤" },
      { href: "/dashboard/classification", label: "Ангилал", icon: "🗂️" },
      { href: "/dashboard/specifications", label: "Тодорхойлолт", icon: "📑" },
      { href: "/dashboard/contracts", label: "Гэрээ", icon: "📄" },
    ],
  },
  {
    title: "Захиргаа",
    items: [
      { href: "/dashboard/team", label: "Баг", icon: "👥" },
      { href: "/dashboard/settings", label: "Тохиргоо", icon: "⚙️" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="rk-sidebar">
      <div className="rk-sidebar-logo">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-md flex items-center justify-center text-white font-bold text-sm" style={{ background: "linear-gradient(135deg, #1e84c4, #7f56da)" }}>M</span>
          <span>MCCQA</span>
        </Link>
      </div>
      <nav className="rk-sidebar-nav">
        {sections.map((sec) => (
          <div key={sec.title}>
            <div className="rk-menu-title">{sec.title}</div>
            {sec.items.map((it) => {
              const active = pathname === it.href;
              return (
                <Link key={it.href} href={it.href} className={`rk-nav-link ${active ? "active" : ""}`}>
                  <span className="rk-nav-icon">{it.icon}</span>
                  <span>{it.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
