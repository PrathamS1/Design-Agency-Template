import type { Metadata } from "next";
import { Sidebar } from "@/components/admin/Sidebar";
import { Topbar } from "@/components/admin/Topbar";

export const metadata: Metadata = {
  title: "Agency Operations Portal",
  description: "Internal client management, project sprints, invoicing, and revenue intelligence.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-slate-900 selection:text-white">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 sm:p-8 lg:p-10 xl:p-12 w-full max-w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
