"use client";

import { AppSidebar } from "@/components/sidebar/AppSidebar";
import { LangProvider } from "@/lib/lang-context";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <div className="scene flex h-screen overflow-hidden" style={{ background: "#00060F" }}>
        <AppSidebar />
        <main className="flex-1 overflow-y-auto min-w-0">
          {children}
        </main>
      </div>
    </LangProvider>
  );
}
