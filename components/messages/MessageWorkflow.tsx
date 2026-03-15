"use client";

import { useState } from "react";
import { type Contact, type MessageStatus } from "@/lib/data";
import { Check, Sparkles, Send, ChevronDown, ChevronUp, Loader2, Clock, Eye, MessageCircle, Calendar } from "lucide-react";

function getStepState(status: MessageStatus): "done" | "active" | "pending" {
  if (status === "replied" || status === "meeting") return "done";
  if (status === "sent" || status === "opened") return "active";
  return "pending";
}

const typeLabel: Record<string, string> = {
  "intro-ask":    "Pedido de intro",
  "warm-message": "Mensaje cálido",
  "follow-up":    "Follow-up",
  "direct":       "Mensaje directo",
};

const statusIcon: Record<MessageStatus, React.ReactNode> = {
  pending: <Clock className="w-3 h-3" />,
  sent:    <Send className="w-3 h-3" />,
  opened:  <Eye className="w-3 h-3" />,
  replied: <MessageCircle className="w-3 h-3" />,
  meeting: <Calendar className="w-3 h-3" />,
};
const statusLabel: Record<MessageStatus, string> = {
  pending: "Pendiente",
  sent:    "Enviado",
  opened:  "Abierto",
  replied: "Respondió",
  meeting: "Reunión",
};
const statusColor: Record<MessageStatus, string> = {
  pending: "#3D6080",
  sent:    "#3B82F6",
  opened:  "#60A5FA",
  replied: "#22C55E",
  meeting: "#8B5CF6",
};

function WorkflowNode({
  msg,
  index,
  isLast,
  contactName,
  isDefaultOpen,
}: {
  msg: Contact["messages"][0];
  index: number;
  isLast: boolean;
  contactName: string;
  isDefaultOpen: boolean;
}) {
  const [open, setOpen] = useState(isDefaultOpen);
  const [aiLoading, setAiLoading] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);

  const state = getStepState(msg.status);
  const isDone = state === "done";
  const isActive = state === "active";
  const isPending = state === "pending";

  async function handleAI() {
    setAiLoading(true);
    try {
      const res = await fetch("/api/generate-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Carlos Diehl (CEO, Paydece — infraestructura de pagos crypto para LATAM)",
          to: msg.to,
          toTitle: msg.toTitle,
          type: msg.type,
          target: contactName,
          context: msg.preview,
        }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setGeneratedText(data.text);
    } catch {
      // fallback demo text
      setGeneratedText(
        `Hola ${msg.to.split(" ")[0]}, me conecté con vos a través de nuestra red en común. Estoy construyendo Paydece, la infraestructura de pagos crypto para LATAM, y me gustaría mucho tener 20 minutos para compartir lo que estamos haciendo. ¿Tenés disponibilidad esta semana?`
      );
    } finally {
      setAiLoading(false);
    }
  }

  const dotColor = isDone ? "#22C55E" : isActive ? "#3B82F6" : "#1E3A5F";

  return (
    <div className="relative">
      {/* Connector line */}
      {!isLast && (
        <div
          className="absolute left-5 top-full"
          style={{
            width: 2,
            height: 12,
            background: isDone
              ? "linear-gradient(180deg, #22C55E40, #1E3A5F)"
              : "#1E3A5F",
            zIndex: 0,
          }}
        />
      )}

      {/* Node card */}
      <div
        className={`overflow-hidden mb-3 rounded-2xl ${isDone ? "" : isActive ? "glass-blue" : "glass"}`}
        style={{
          ...(isDone ? {
            background: "rgba(10, 30, 20, 0.45)",
            backdropFilter: "blur(20px) saturate(160%)",
            WebkitBackdropFilter: "blur(20px) saturate(160%)",
            border: "1px solid rgba(34,197,94,0.18)",
            boxShadow: "0 4px 24px rgba(34,197,94,0.08), inset 0 1px 0 rgba(255,255,255,0.06)",
          } : isActive ? {
            boxShadow: "0 0 28px rgba(59,130,246,0.15), 0 8px 32px rgba(37,99,235,0.12), inset 0 1px 0 rgba(255,255,255,0.07)",
          } : {}),
        }}
      >
        {/* Header — always visible, clickable */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all"
          style={{
            background: open
              ? isDone ? "rgba(34,197,94,0.06)" : isActive ? "rgba(59,130,246,0.08)" : "rgba(255,255,255,0.02)"
              : "transparent",
            borderBottom: open ? "1px solid rgba(255,255,255,0.045)" : "none",
          }}
        >
          {/* Step badge */}
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
            style={{
              background: isDone
                ? "rgba(34,197,94,0.15)"
                : isActive
                ? "rgba(59,130,246,0.2)"
                : "#061224",
              border: `1px solid ${dotColor}40`,
              color: isDone ? "#22C55E" : isActive ? "#60A5FA" : "#3D6080",
            }}
          >
            {isDone ? <Check className="w-3.5 h-3.5" /> : index + 1}
          </div>

          {/* Type + recipient */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-sm font-medium"
                style={{ color: isDone || isActive ? "#E2E8F0" : "#7CA3C8" }}
              >
                {typeLabel[msg.type]}
              </span>
              <span className="text-xs" style={{ color: "#3D6080" }}>→</span>
              <span
                className="text-sm"
                style={{ color: isDone || isActive ? "#60A5FA" : "#3D6080" }}
              >
                {msg.to.split(" ")[0]}
              </span>
              {msg.daysAfter !== undefined && msg.daysAfter > 0 && (
                <span
                  className="text-xs px-1.5 py-0.5 rounded"
                  style={{ background: "#061224", color: "#3D6080", border: "1px solid #0D2549" }}
                >
                  +{msg.daysAfter}d
                </span>
              )}
            </div>
            {msg.date && (
              <p className="text-xs mt-0.5" style={{ color: "#3D6080" }}>
                {msg.date}
              </p>
            )}
          </div>

          {/* Status badge + chevron */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="flex items-center gap-1 text-xs px-2 py-1 rounded-md"
              style={{
                color: statusColor[msg.status],
                background: `${statusColor[msg.status]}15`,
                border: `1px solid ${statusColor[msg.status]}30`,
              }}
            >
              {statusIcon[msg.status]}
              {statusLabel[msg.status]}
            </span>
            {open
              ? <ChevronUp className="w-3.5 h-3.5" style={{ color: "#3D6080" }} />
              : <ChevronDown className="w-3.5 h-3.5" style={{ color: "#3D6080" }} />
            }
          </div>
        </button>

        {/* Expanded body */}
        {open && (
          <div className="px-4 pb-4 pt-3 animate-fade-in">
            {/* Para */}
            <div className="mb-3">
              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#4A7099" }}>Para</p>
              <p className="text-sm font-medium" style={{ color: "#60A5FA" }}>
                {msg.to}
                <span className="font-normal ml-1" style={{ color: "#7CA3C8" }}>· {msg.toTitle}</span>
              </p>
            </div>

            {/* Asunto */}
            <div className="mb-3">
              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#4A7099" }}>Asunto</p>
              <p className="text-sm" style={{ color: "#E2E8F0" }}>{msg.subject}</p>
            </div>

            {/* Mensaje */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#4A7099" }}>Mensaje</p>
                {generatedText && (
                  <span className="text-xs flex items-center gap-1" style={{ color: "#3B82F6" }}>
                    <Sparkles className="w-3 h-3" /> Generado con AI
                  </span>
                )}
              </div>
              <div className="glass-inner rounded-xl p-3">
                <p className="text-sm leading-relaxed" style={{ color: generatedText ? "#E2E8F0" : "#7CA3C8" }}>
                  {generatedText ?? msg.preview}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={handleAI}
                disabled={aiLoading}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all glass glass-hover"
                style={{
                  color: "#60A5FA",
                  opacity: aiLoading ? 0.7 : 1,
                }}
              >
                {aiLoading
                  ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Generando...</>
                  : generatedText
                  ? <><Sparkles className="w-3.5 h-3.5" /> Regenerar</>
                  : <><Sparkles className="w-3.5 h-3.5" /> Generar con AI</>
                }
              </button>

              {(isPending || isActive) && (
                <button
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
                    border: "1px solid rgba(59,130,246,0.4)",
                    color: "#fff",
                    boxShadow: "0 0 14px rgba(59,130,246,0.35)",
                  }}
                >
                  <Send className="w-3.5 h-3.5" /> Enviar
                </button>
              )}

              {isDone && msg.date && (
                <span className="text-xs flex items-center gap-1 ml-auto" style={{ color: "#3D6080" }}>
                  <Check className="w-3 h-3" style={{ color: "#22C55E" }} />
                  Enviado el {msg.date}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function MessageWorkflow({ contact }: { contact: Contact }) {
  const done = contact.messages.filter((m) => getStepState(m.status) === "done").length;
  const active = contact.messages.findIndex((m) => getStepState(m.status) === "active");
  const pct = Math.round((done / contact.messages.length) * 100);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold" style={{ color: "#E2E8F0" }}>
            Workflow de mensajes
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "#3D6080" }}>
            {done} de {contact.messages.length} pasos completados
          </p>
        </div>
        <span className="text-2xl font-bold" style={{ color: "#3B82F6" }}>{pct}%</span>
      </div>

      {/* Progress bar */}
      <div className="h-1 rounded-full mb-6" style={{ background: "rgba(255,255,255,0.05)" }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #1a3a6b, #3B82F6, #60A5FA)",
            boxShadow: "0 0 8px rgba(59,130,246,0.5)",
          }}
        />
      </div>

      {/* Nodes column */}
      <div>
        {contact.messages.map((msg, i) => (
          <WorkflowNode
            key={msg.id}
            msg={msg}
            index={i}
            isLast={i === contact.messages.length - 1}
            contactName={contact.name}
            isDefaultOpen={i === active}
          />
        ))}
      </div>
    </div>
  );
}
