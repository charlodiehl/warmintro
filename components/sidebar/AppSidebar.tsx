"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contactLists } from "@/lib/data";
import { useLang } from "@/lib/lang-context";
import { LayoutDashboard, Search, ChevronDown, ChevronRight, Plus, Flame, Settings } from "lucide-react";
import { ListIcon } from "@/components/ui/ListIcon";

export function AppSidebar() {
  const pathname  = usePathname();
  const [listsOpen, setListsOpen] = useState(true);
  const { lang, setLang, t } = useLang();

  const navItems = [
    { href: "/dashboard",       icon: LayoutDashboard, label: t.dashboard },
    { href: "/dashboard/leads", icon: Search,           label: t.leadGen },
  ];

  const isActive   = (href: string) => pathname === href;
  const listActive = (id: string)   => pathname.includes(id);

  return (
    <aside className="glass-sidebar w-56 h-full flex flex-col shrink-0">

      {/* Logo */}
      <div className="h-14 flex items-center justify-between px-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.045)" }}>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: "linear-gradient(160deg, #0a1a3e 0%, #1d4ed8 55%, #60a5fa 100%)",
              boxShadow: "0 0 18px rgba(59,130,246,0.6), 0 0 6px rgba(96,165,250,0.4)",
              border: "1px solid rgba(96,165,250,0.25)",
            }}>
            <Flame className="w-4 h-4" style={{ color: "#bfdbfe", filter: "drop-shadow(0 0 4px rgba(147,197,253,0.9))" }} />
          </div>
          <span className="text-sm font-semibold tracking-tight" style={{ color: "#E2E8F0" }}>WarmIntro</span>
        </div>
        {/* Language toggle */}
        <button
          onClick={() => setLang(lang === "es" ? "en" : "es")}
          className="text-xs font-semibold px-1.5 py-0.5 rounded transition-all"
          style={{
            color: "#60A5FA",
            background: "rgba(59,130,246,0.1)",
            border: "1px solid rgba(59,130,246,0.2)",
          }}
          title="Toggle language"
        >
          {lang === "es" ? "EN" : "ES"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">

        {/* Main nav */}
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all"
            style={{
              background: isActive(href) ? "rgba(37,99,235,0.15)" : "transparent",
              border: `1px solid ${isActive(href) ? "rgba(59,130,246,0.22)" : "transparent"}`,
              color: isActive(href) ? "#60A5FA" : "#4A7099",
              backdropFilter: isActive(href) ? "blur(8px)" : "none",
              boxShadow: isActive(href) ? "inset 0 1px 0 rgba(255,255,255,0.06)" : "none",
            }}>
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {label}
          </Link>
        ))}

        <div className="my-2 mx-3" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }} />

        {/* Lists section */}
        <button onClick={() => setListsOpen(!listsOpen)}
          className="w-full flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors"
          style={{ color: "#2D4A6B" }}>
          {listsOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
          {t.myLists}
        </button>

        {listsOpen && (
          <div className="space-y-0.5 animate-fade-in">
            {contactLists.map((list) => {
              const active = listActive(list.id);
              const pct = Math.round((list.connected / list.count) * 100);
              return (
                <Link key={list.id} href={`/dashboard/${list.id}`}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all"
                  style={{
                    background: active ? "rgba(37,99,235,0.12)" : "transparent",
                    border: `1px solid ${active ? "rgba(59,130,246,0.18)" : "transparent"}`,
                    backdropFilter: active ? "blur(8px)" : "none",
                    boxShadow: active ? "inset 0 1px 0 rgba(255,255,255,0.05)" : "none",
                  }}>
                  <ListIcon name={list.icon} size="sm" active={active} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium truncate"
                        style={{ color: active ? "#7CA3C8" : "#4A7099" }}>
                        {list.name}
                      </span>
                      <span className="text-xs ml-1 shrink-0" style={{ color: "#2D4A6B" }}>
                        {list.count}
                      </span>
                    </div>
                    <div className="mt-1.5 h-0.5 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.05)" }}>
                      <div className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: active
                            ? "linear-gradient(90deg, #2563EB, #60A5FA)"
                            : "linear-gradient(90deg, #1a3a6b, #2563EB)",
                          boxShadow: active ? "0 0 4px rgba(59,130,246,0.6)" : "none",
                        }} />
                    </div>
                  </div>
                  {active && (
                    <div className="w-1 h-1 rounded-full shrink-0"
                      style={{ background: "#3B82F6", boxShadow: "0 0 6px #3B82F6" }} />
                  )}
                </Link>
              );
            })}

            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-colors"
              style={{ border: "1px dashed rgba(255,255,255,0.07)", color: "#2D4A6B" }}>
              <Plus className="w-3 h-3" /> {t.newList}
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <Link href="/dashboard/settings"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors"
          style={{ color: "#2D4A6B" }}>
          <Settings className="w-3.5 h-3.5" />
          {t.settings}
        </Link>
        <div className="flex items-center gap-2 px-3 py-2 mt-1">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{ background: "linear-gradient(135deg, #1a3a6b, #2563EB)", color: "#fff", boxShadow: "0 0 10px rgba(59,130,246,0.35)" }}>
            CD
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium truncate" style={{ color: "#7CA3C8" }}>Carlos Diehl</p>
            <p className="text-xs truncate" style={{ color: "#4A7099" }}>CEO · Paydece</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
