import type { Metadata } from "next";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = {
  title: "Client Project Workspace | Vanguard Studio",
  description: "Secure client onboarding and real-time sprint tracking portal.",
};

export default function PublicOnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-slate-900 selection:text-white flex flex-col bg-dot-grid">
      {/* Minimal Client Header */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-30">
        <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-20 h-16 flex items-center justify-between">
          <Logo isLink={false} />
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs select-none">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Client Secure Workspace
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 py-10 sm:py-16 px-6 sm:px-10 lg:px-14 xl:px-20 w-full max-w-full">
        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 font-medium">
        <p>© {new Date().getFullYear()} Vanguard Studio. Confidential Client Workspace.</p>
      </footer>
    </div>
  );
}
