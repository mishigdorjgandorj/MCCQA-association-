import type { Metadata } from "next";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";

export const metadata: Metadata = {
  title: "Хяналтын самбар — MCCQA",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="rk-wrapper">
      <Sidebar />
      <div className="rk-page">
        <Topbar />
        <main className="rk-page-content">{children}</main>
        <footer className="px-6 py-4 text-xs text-[#8486a7] border-t border-[#eef2f7] bg-white">
          © 2026 MCCQA · Хяналтын самбар
        </footer>
      </div>
    </div>
  );
}
