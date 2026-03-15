"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { contactLists, getContactsByListId, type Contact } from "@/lib/data";
import { useLang } from "@/lib/lang-context";
import { ArrowLeft, Plus, Search, Filter, MapPin, Users, ChevronRight } from "lucide-react";
import { ListIcon } from "@/components/ui/ListIcon";

/* ── Degree tag — monochromatic blue ── */
function DegreeTag({ degree }: { degree: 1 | 2 | 3 }) {
  const { t } = useLang();
  const cfg = {
    1: { color: "#93C5FD", bg: "rgba(147,197,253,0.1)", label: t.degree1 },
    2: { color: "#60A5FA", bg: "rgba(96,165,250,0.1)",  label: t.degree2 },
    3: { color: "#3B82F6", bg: "rgba(59,130,246,0.12)", label: t.degree3 },
  }[degree];
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
      {cfg.label}
    </span>
  );
}

/* ── Mini path preview — all blue avatars ── */
function PathPreview({ contact }: { contact: Contact }) {
  const nodes = [contact.path.you, ...contact.path.bridges, contact.path.target];
  const avatarGradients = [
    "linear-gradient(135deg, #1a3a6b, #2563EB)",
    "linear-gradient(135deg, #1E3A5F, #3B82F6)",
    "linear-gradient(135deg, #2563EB, #60A5FA)",
    "linear-gradient(135deg, #3B82F6, #93C5FD)",
  ];
  return (
    <div className="flex items-center gap-1 mt-2">
      {nodes.map((node, i) => (
        <div key={node.id} className="flex items-center gap-1">
          <div
            title={node.name}
            className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
            style={{
              background: avatarGradients[i % avatarGradients.length],
              boxShadow: i === nodes.length - 1 ? "0 0 8px rgba(59,130,246,0.6)" : "0 0 4px rgba(59,130,246,0.25)",
              border: i === nodes.length - 1 ? "1px solid rgba(59,130,246,0.5)" : "1px solid rgba(59,130,246,0.2)",
            }}
          >
            {node.avatar.slice(0, 1)}
          </div>
          {i < nodes.length - 1 && (
            <ChevronRight className="w-2.5 h-2.5" style={{ color: "#2D4A6B" }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Message progress bar — blue spectrum ── */
const msgColors: Record<string, string> = {
  pending: "rgba(255,255,255,0.07)",
  sent:    "#1a3a6b",
  opened:  "#2563EB",
  replied: "#3B82F6",
  meeting: "#60A5FA",
};
const msgGlows: Record<string, string> = {
  sent:    "0 0 4px rgba(26,58,107,0.6)",
  opened:  "0 0 5px rgba(37,99,235,0.6)",
  replied: "0 0 6px rgba(59,130,246,0.7)",
  meeting: "0 0 8px rgba(96,165,250,0.8)",
};

/* ── Status config — blue scale ── */
const statusCfg = {
  "not-started": { color: "#4A7099", bg: "rgba(74,112,153,0.12)", border: "rgba(74,112,153,0.2)" },
  "in-progress": { color: "#60A5FA", bg: "rgba(96,165,250,0.12)", border: "rgba(96,165,250,0.25)" },
  "connected":   { color: "#93C5FD", bg: "rgba(147,197,253,0.12)",border: "rgba(147,197,253,0.25)" },
  "meeting-set": { color: "#E2E8F0", bg: "rgba(226,232,240,0.1)", border: "rgba(226,232,240,0.2)" },
  "closed":      { color: "#3B82F6", bg: "rgba(59,130,246,0.1)",  border: "rgba(59,130,246,0.2)"  },
} as const;

/* ── Contact card ── */
function ContactCard({ contact }: { contact: Contact }) {
  const { t } = useLang();
  const cfg = statusCfg[contact.status as keyof typeof statusCfg] ?? statusCfg["in-progress"];
  const statusLabels: Record<string, string> = {
    "not-started": t.notStarted,
    "in-progress": t.enProgreso,
    "connected":   t.connectedLabel,
    "meeting-set": t.meetingSet,
    "closed":      t.closed,
  };
  const sentMessages = contact.messages.filter((m) => m.status !== "pending").length;

  return (
    <Link
      href={`/dashboard/${contact.listId}/${contact.id}`}
      className="block glass glass-hover rounded-2xl p-4 animate-fade-in group"
    >
      <div className="flex items-start gap-3">
        {/* Avatar — always blue gradient */}
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{
            background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
            boxShadow: "0 0 14px rgba(59,130,246,0.35)",
            border: "1px solid rgba(59,130,246,0.25)",
          }}>
          {contact.avatar}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold transition-colors" style={{ color: "#E2E8F0" }}>
                {contact.name}
              </h3>
              <p className="text-xs" style={{ color: "#7CA3C8" }}>{contact.title}</p>
              <p className="text-xs" style={{ color: "#4A7099" }}>{contact.company}</p>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold shrink-0"
              style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}>
              {statusLabels[contact.status] ?? contact.status}
            </span>
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <DegreeTag degree={contact.degree} />
            <span className="text-xs flex items-center gap-1" style={{ color: "#4A7099" }}>
              <MapPin className="w-2.5 h-2.5" />
              {contact.location.split(",")[0]}
            </span>
            <span className="text-xs flex items-center gap-1" style={{ color: "#4A7099" }}>
              <Users className="w-2.5 h-2.5" />
              {contact.mutualConnections} {t.inCommon}
            </span>
          </div>

          {/* Path */}
          <PathPreview contact={contact} />

          {/* Message progress */}
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs" style={{ color: "#4A7099" }}>{t.msgWorkflow}</span>
              <span className="text-xs font-medium" style={{ color: "#60A5FA" }}>
                {sentMessages}/{contact.messages.length}
              </span>
            </div>
            <div className="flex gap-1">
              {contact.messages.map((msg) => (
                <div key={msg.id} className="h-1 flex-1 rounded-full transition-all duration-500"
                  style={{
                    background: msgColors[msg.status] ?? msgColors.pending,
                    boxShadow: msgGlows[msg.status] ?? "none",
                  }} />
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-1 mt-2.5 flex-wrap">
            {contact.tags.slice(0, 3).map((tag) => (
              <span key={tag}
                className="px-1.5 py-0.5 rounded-md text-xs glass"
                style={{ color: "#4A7099" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ── Page ── */
export default function ListPage() {
  const { listId } = useParams<{ listId: string }>();
  const { t } = useLang();
  const list         = contactLists.find((l) => l.id === listId);
  const listContacts = getContactsByListId(listId);

  if (!list) {
    return (
      <div className="flex items-center justify-center h-full" style={{ color: "#4A7099" }}>
        Lista no encontrada
      </div>
    );
  }

  const pct      = Math.round((list.connected / list.count) * 100);
  const notStarted = list.count - list.connected - list.inProgress;

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in">

      {/* Header */}
      <div className="mb-6">
        <Link href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs mb-4 transition-colors hover:opacity-80"
          style={{ color: "#4A7099" }}>
          <ArrowLeft className="w-3.5 h-3.5" /> {t.back}
        </Link>

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <ListIcon name={list.icon} size="lg" active />
            <div>
              <h1 className="text-xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}>{list.name}</h1>
              <p className="text-sm" style={{ color: "#4A7099" }}>{list.description}</p>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
              border: "1px solid rgba(59,130,246,0.4)",
              boxShadow: "0 0 16px rgba(59,130,246,0.3)",
            }}>
            <Plus className="w-4 h-4" /> {t.addLead}
          </button>
        </div>

        {/* Stats bar */}
        <div className="mt-5 glass flex items-center gap-6 p-4 rounded-2xl">
          {[
            { label: t.totalLeads,  value: list.count,                            color: "#7CA3C8" },
            { label: t.connected,   value: list.connected,                        color: "#60A5FA" },
            { label: t.enProgreso,  value: list.inProgress,                       color: "#3B82F6" },
            { label: t.notStarted,  value: notStarted,                            color: "#4A7099" },
          ].map(({ label, value, color }) => (
            <div key={label} className="text-center">
              <p className="text-xl font-bold" style={{ color, textShadow: `0 0 16px ${color}50` }}>{value}</p>
              <p className="text-xs" style={{ color: "#4A7099" }}>{label}</p>
            </div>
          ))}
          <div className="flex-1 ml-4">
            <div className="flex justify-between text-xs mb-1.5">
              <span style={{ color: "#4A7099" }}>{t.generalProgress}</span>
              <span style={{ color: "#60A5FA" }}>{pct}%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${pct}%`,
                  background: "linear-gradient(90deg, #1a3a6b, #3B82F6, #60A5FA)",
                  boxShadow: "0 0 8px rgba(59,130,246,0.6)",
                }} />
            </div>
          </div>
        </div>
      </div>

      {/* Search + filter */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4A7099" }} />
          <input
            placeholder={t.searchContacts}
            className="w-full h-9 pl-9 pr-4 rounded-xl text-sm outline-none transition-all glass"
            style={{ color: "#E2E8F0", background: "transparent" }}
          />
        </div>
        <button className="flex items-center gap-2 h-9 px-3 rounded-xl text-sm transition-all glass glass-hover"
          style={{ color: "#7CA3C8" }}>
          <Filter className="w-3.5 h-3.5" /> {t.filter}
        </button>
      </div>

      {/* Cards */}
      {listContacts.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {listContacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4">
            <ListIcon name={list.icon} size="lg" active />
          </div>
          <p className="text-sm font-medium" style={{ color: "#7CA3C8" }}>{t.noContacts}</p>
          <p className="text-xs mt-1" style={{ color: "#4A7099" }}>{t.noContactsSub}</p>
          <button className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #1a3a6b, #2563EB)", border: "1px solid rgba(59,130,246,0.4)" }}>
            <Plus className="w-4 h-4" /> {t.addFirstLead}
          </button>
        </div>
      )}
    </div>
  );
}
