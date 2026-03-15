"use client";

import Link from "next/link";
import { contactLists, contacts } from "@/lib/data";
import { ListIcon } from "@/components/ui/ListIcon";
import { ArrowRight, Flame, Users, Activity } from "lucide-react";

function StatCard({ label, value, color = "#3B82F6" }: { label: string; value: string | number; color?: string }) {
  return (
    <div className="glass p-5 rounded-2xl">
      <p className="text-2xl font-bold mb-1" style={{ color, textShadow: `0 0 20px ${color}60` }}>{value}</p>
      <p className="text-xs" style={{ color: "#4A7099" }}>{label}</p>
    </div>
  );
}

function ListCard({ list }: { list: typeof contactLists[0] }) {
  const pct = Math.round((list.connected / list.count) * 100);
  return (
    <Link href={`/dashboard/${list.id}`}
      className="block glass glass-hover p-5 rounded-2xl group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <ListIcon name={list.icon} size="sm" />
          <div>
            <p className="text-sm font-semibold" style={{ color: "#E2E8F0" }}>{list.name}</p>
            <p className="text-xs" style={{ color: "#4A7099" }}>{list.description}</p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-60 transition-opacity" style={{ color: "#60A5FA" }} />
      </div>
      <div className="flex gap-5 mb-3">
        <div><p className="text-lg font-bold" style={{ color: "#E2E8F0" }}>{list.count}</p><p className="text-xs" style={{ color: "#4A7099" }}>Leads</p></div>
        <div><p className="text-lg font-bold" style={{ color: "#3B82F6" }}>{list.connected}</p><p className="text-xs" style={{ color: "#4A7099" }}>Conectados</p></div>
        <div><p className="text-lg font-bold" style={{ color: "#60A5FA" }}>{list.inProgress}</p><p className="text-xs" style={{ color: "#4A7099" }}>En progreso</p></div>
      </div>
      <div className="h-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
        <div className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #1a3a6b, #3B82F6, #60A5FA)",
            boxShadow: "0 0 6px rgba(59,130,246,0.5)",
          }} />
      </div>
      <p className="text-right text-xs mt-1" style={{ color: "#4A7099" }}>{pct}%</p>
    </Link>
  );
}

export default function DashboardPage() {
  const totalLeads     = contactLists.reduce((s, l) => s + l.count, 0);
  const totalConnected = contactLists.reduce((s, l) => s + l.connected, 0);
  const totalInProgress= contactLists.reduce((s, l) => s + l.inProgress, 0);
  const meetings       = contacts.filter((c) => c.status === "meeting-set").length;
  const recent         = [...contacts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in" style={{ color: "#E2E8F0" }}>

      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-1.5 text-xs mb-2" style={{ color: "#4A7099" }}>
          <Flame className="w-3 h-3" style={{ color: "#60A5FA", filter: "drop-shadow(0 0 4px rgba(96,165,250,0.8))" }} /> WarmIntro
        </div>
        <h1 className="text-2xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}>Buen día, Carlos</h1>
        <p className="text-sm mt-1" style={{ color: "#4A7099" }}>
          <span style={{ color: "#3B82F6" }}>{totalInProgress}</span> introductions en progreso ·{" "}
          <span style={{ color: "#60A5FA" }}>{meetings} reunión</span> agendada esta semana
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-7">
        <StatCard label="Total leads"   value={totalLeads}       color="#7CA3C8" />
        <StatCard label="Conectados"    value={totalConnected}   color="#3B82F6" />
        <StatCard label="En progreso"   value={totalInProgress}  color="#60A5FA" />
        <StatCard label="Reuniones"     value={meetings}         color="#93C5FD" />
      </div>

      {/* Lists */}
      <h2 className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: "#4A7099" }}>
        <Users className="w-3.5 h-3.5" style={{ color: "#3B82F6" }} /> Listas de contactos
      </h2>
      <div className="grid grid-cols-2 gap-3 mb-7">
        {contactLists.map((l) => <ListCard key={l.id} list={l} />)}
      </div>

      {/* Activity + Next step */}
      <div className="grid grid-cols-2 gap-4">

        {/* Actividad */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: "#4A7099" }}>
            <Activity className="w-3.5 h-3.5" style={{ color: "#3B82F6" }} /> Actividad reciente
          </h3>
          <div className="space-y-3">
            {recent.map((c) => {
              const stColors: Record<string, string> = {
                "not-started": "#2D4A6B", "in-progress": "#2563EB",
                "connected": "#3B82F6", "meeting-set": "#60A5FA", "closed": "#93C5FD",
              };
              const stLabels: Record<string, string> = {
                "not-started": "Sin iniciar", "in-progress": "En progreso",
                "connected": "Conectado", "meeting-set": "Reunión", "closed": "Cerrado",
              };
              return (
                <Link key={c.id} href={`/dashboard/${c.listId}/${c.id}`}
                  className="flex items-center gap-3 group rounded-xl px-2 py-1.5 transition-all glass-hover"
                  style={{ margin: "0 -8px" }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg, #1a3a6b, #2563EB)", color: "#fff", boxShadow: "0 0 10px rgba(59,130,246,0.3)" }}>
                    {c.avatar.slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate" style={{ color: "#7CA3C8" }}>{c.name}</p>
                    <p className="text-xs truncate" style={{ color: "#4A7099" }}>{c.company}</p>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full shrink-0"
                    style={{ color: stColors[c.status], background: `${stColors[c.status]}22`, border: `1px solid ${stColors[c.status]}40` }}>
                    {stLabels[c.status]}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Next step */}
        <div className="glass-pro rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-blue" style={{ backgroundSize: "24px 24px", opacity: 0.5 }} />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-3.5 h-3.5" style={{ color: "#60A5FA", filter: "drop-shadow(0 0 4px rgba(96,165,250,0.8))" }} />
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#3B82F6" }}>Próximo paso</span>
            </div>
            <p className="text-sm font-semibold mb-1" style={{ color: "#E2E8F0" }}>Follow-up con Pablo Rodríguez</p>
            <p className="text-xs mb-5 leading-relaxed" style={{ color: "#7CA3C8" }}>
              3 días sin respuesta. Es el momento de hacer follow-up para llegar a Santiago Gomez en Kaszek.
            </p>
            <Link href="/dashboard/inversores/1"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
                border: "1px solid rgba(59,130,246,0.4)",
                color: "#fff",
                boxShadow: "0 0 16px rgba(59,130,246,0.35)",
              }}>
              Ver ruta <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
