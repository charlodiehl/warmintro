"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getContactById, contactLists } from "@/lib/data";
import { NetworkCanvas } from "@/components/canvas/NetworkCanvas";
import { MessageWorkflow } from "@/components/messages/MessageWorkflow";
import { useLang } from "@/lib/lang-context";
import { ArrowLeft, Linkedin, ExternalLink } from "lucide-react";
import { ListIcon } from "@/components/ui/ListIcon";
import { useState } from "react";

const statusStyles: Record<string, { label: string; color: string }> = {
  "not-started": { label: "Sin iniciar",      color: "#4A7099" },
  "in-progress": { label: "En progreso",      color: "#2563EB" },
  "connected":   { label: "Conectado",        color: "#3B82F6" },
  "meeting-set": { label: "Reunión agendada", color: "#60A5FA" },
  "closed":      { label: "Cerrado",          color: "#93C5FD" },
};

export default function ContactDetailPage() {
  const { listId, contactId } = useParams<{ listId: string; contactId: string }>();
  const { t } = useLang();
  const contact = getContactById(contactId);
  const list    = contactLists.find((l) => l.id === listId);
  const [tab, setTab] = useState<"map" | "steps">("map");

  if (!contact || !list) return null;

  const st          = statusStyles[contact.status] ?? statusStyles["not-started"];
  const degreeLabel = ["", t.degree1, t.degree2, t.degree3][contact.degree];
  const allNodes    = [contact.path.you, ...contact.path.bridges, contact.path.target];

  return (
    <div className="flex h-full animate-fade-in">

      {/* ── Left panel: contact card ── */}
      <div className="glass-sidebar w-64 shrink-0 flex flex-col overflow-y-auto">

        {/* Back link */}
        <div className="p-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.045)" }}>
          <Link href={`/dashboard/${listId}`}
            className="flex items-center gap-2 text-xs transition-all hover:opacity-80"
            style={{ color: "#4A7099" }}>
            <ArrowLeft className="w-3 h-3" />
            <ListIcon name={list.icon} size="sm" /> {list.name}
          </Link>
        </div>

        {/* Contact info */}
        <div className="p-5 flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold mb-3 animate-glow-pulse"
            style={{
              background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
              border: "2px solid rgba(59,130,246,0.4)",
              boxShadow: "0 0 24px rgba(59,130,246,0.45)",
              color: "#fff",
            }}>
            {contact.avatar}
          </div>

          <p className="text-base font-bold mb-0.5" style={{ color: "#E2E8F0" }}>{contact.name}</p>
          <p className="text-xs mb-0.5" style={{ color: "#7CA3C8" }}>{contact.title}</p>
          <p className="text-xs font-medium mb-3" style={{ color: "#60A5FA" }}>{contact.company}</p>

          {/* Status pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 glass"
            style={{ color: st.color, border: `1px solid ${st.color}40` }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: st.color }} />
            <span className="text-xs font-medium">{st.label}</span>
          </div>

          {/* Meta info */}
          <div className="w-full space-y-2.5 text-left mb-4 glass rounded-xl p-3">
            {[
              { label: "Grado",     value: degreeLabel },
              { label: t.inCommon,  value: `${contact.mutualConnections}` },
              { label: "Industria", value: contact.industry },
              { label: "Ubicación", value: contact.location.split(",")[0] },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-xs" style={{ color: "#2D4A6B" }}>{label}</span>
                <span className="text-xs font-medium" style={{ color: "#7CA3C8" }}>{value}</span>
              </div>
            ))}
          </div>

          {/* LinkedIn button */}
          <a href={contact.linkedinUrl}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90 glass glass-hover"
            style={{ color: "#60A5FA", border: "1px solid rgba(10,102,194,0.35)" }}>
            <Linkedin className="w-3.5 h-3.5" />
            Ver en LinkedIn
            <ExternalLink className="w-3 h-3 opacity-50" />
          </a>
        </div>

        {/* Tags */}
        {contact.tags.length > 0 && (
          <div className="px-5 pb-4">
            <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#2D4A6B" }}>{t.tags}</p>
            <div className="flex flex-wrap gap-1.5">
              {contact.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded-lg text-xs glass"
                  style={{ color: "#4A7099" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        <div className="px-5 pb-5 mt-auto">
          <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#2D4A6B" }}>{t.notes}</p>
          <p className="text-xs leading-relaxed" style={{ color: "#4A7099" }}>{contact.notes}</p>
        </div>
      </div>

      {/* ── Right panel: tabs ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Tab bar */}
        <div className="flex items-center gap-1 px-5 py-3 shrink-0 glass-nav">
          {[
            { id: "map"   as const, label: t.networkMap },
            { id: "steps" as const, label: t.msgWorkflow },
          ].map(({ id, label }) => (
            <button key={id} onClick={() => setTab(id)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
              style={{
                background: tab === id ? "rgba(37,99,235,0.15)" : "transparent",
                border: `1px solid ${tab === id ? "rgba(59,130,246,0.35)" : "transparent"}`,
                color:  tab === id ? "#60A5FA" : "#3D6080",
                boxShadow: tab === id ? "0 0 10px rgba(59,130,246,0.12)" : "none",
                backdropFilter: tab === id ? "blur(8px)" : "none",
              }}>
              {label}
            </button>
          ))}
        </div>

        {tab === "map" ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Breadcrumb */}
            <div className="px-5 py-2.5 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <div className="flex items-center gap-2 text-xs" style={{ color: "#2D4A6B" }}>
                {allNodes.map((n, i) => (
                  <span key={n.id} className="flex items-center gap-2">
                    <span style={{ color: i === allNodes.length - 1 ? "#60A5FA" : "#7CA3C8" }}>
                      {n.name.split(" ")[0]}
                    </span>
                    {i < allNodes.length - 1 && <span style={{ color: "#1E3A5F" }}>→</span>}
                  </span>
                ))}
              </div>
            </div>
            {/* Canvas — deep background with subtle inner orb */}
            <div className="flex-1 relative"
              style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(8,20,58,0.9) 0%, #00060F 70%)" }}>
              <NetworkCanvas contact={contact} />
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <MessageWorkflow contact={contact} />
          </div>
        )}
      </div>
    </div>
  );
}
