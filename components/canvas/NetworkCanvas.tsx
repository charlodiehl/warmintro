"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  addEdge,
  Background,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
  type Connection,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { Contact } from "@/lib/data";

// ── Icons inline (no dep)
function IconUser() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  );
}
function IconLinkedin() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  );
}

type NodeData = {
  isYou: boolean;
  isTarget: boolean;
  isActive: boolean;
  name: string;
  title: string;
  company: string;
  avatar: string;
  degree?: number;
  [key: string]: unknown;
};

// ── Pill node — estilo imagen 1
function PillNode({ data }: NodeProps) {
  const d = data as NodeData;
  const base = "#0A1E3D";
  const activeBg = "linear-gradient(135deg, #1a3a6b, #2563EB)";
  const targetBg = "linear-gradient(135deg, #1E4080, #3B82F6)";

  return (
    <div style={{ position: "relative" }}>
      {/* Glow ring para target */}
      {d.isTarget && (
        <div style={{
          position: "absolute", inset: -6, borderRadius: 999,
          border: "1.5px solid rgba(59,130,246,0.4)",
          animation: "ping-soft 2s cubic-bezier(0,0,0.2,1) infinite",
          pointerEvents: "none",
        }} />
      )}

      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "9px 16px 9px 10px",
        borderRadius: 999,
        background: d.isTarget ? targetBg : d.isActive ? activeBg : base,
        border: `1px solid ${d.isTarget ? "#3B82F6" : d.isActive ? "#1a3a6b" : "#0D2549"}`,
        boxShadow: d.isTarget
          ? "0 0 24px rgba(59,130,246,0.5), 0 0 48px rgba(59,130,246,0.2)"
          : d.isActive
          ? "0 0 12px rgba(59,130,246,0.25)"
          : "none",
        minWidth: 140,
        position: "relative",
      }}>
        {/* Icon circle */}
        <div style={{
          width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
          background: d.isTarget
            ? "rgba(255,255,255,0.15)"
            : d.isActive
            ? "rgba(59,130,246,0.2)"
            : "rgba(59,130,246,0.08)",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: `1px solid ${d.isTarget ? "rgba(255,255,255,0.2)" : "rgba(59,130,246,0.2)"}`,
          color: d.isTarget ? "#fff" : d.isActive ? "#60A5FA" : "#3D6080",
        }}>
          {d.isYou ? <IconUser /> : d.isTarget ? <IconStar /> : <IconLinkedin />}
        </div>

        <div>
          <p style={{
            fontSize: 12, fontWeight: 600, lineHeight: 1.3,
            color: d.isTarget || d.isActive ? "#E2E8F0" : "#7CA3C8",
            margin: 0,
          }}>{d.name}</p>
          <p style={{
            fontSize: 10, lineHeight: 1.2, margin: 0,
            color: d.isTarget ? "rgba(255,255,255,0.6)" : "#3D6080",
          }}>{d.company}</p>
        </div>

        {/* Degree badge */}
        {d.degree && !d.isYou && !d.isTarget && (
          <div style={{
            position: "absolute", top: -6, right: 8,
            padding: "1px 6px", borderRadius: 999, fontSize: 9, fontWeight: 700,
            background: "#061224", border: "1px solid #1a3a6b",
            color: d.isActive ? "#60A5FA" : "#3D6080",
          }}>
            {d.degree}°
          </div>
        )}

        {d.isYou && (
          <div style={{
            position: "absolute", top: -6, right: 8,
            padding: "1px 6px", borderRadius: 999, fontSize: 9, fontWeight: 700,
            background: "#2563EB", color: "#fff",
          }}>Tú</div>
        )}
      </div>

      <Handle type="source" position={Position.Right} style={{ opacity: 0, width: 1, height: 1 }} />
      <Handle type="target" position={Position.Left} style={{ opacity: 0, width: 1, height: 1 }} />
    </div>
  );
}

const nodeTypes = { pill: PillNode };

function buildFlow(contact: Contact): { nodes: Node[]; edges: Edge[] } {
  const { you, bridges, target } = contact.path;
  const allNodes = [you, ...bridges, target];
  const xGap = 220;
  const yBase = 80;

  const nodes: Node[] = allNodes.map((n, i) => {
    const msgStatus = contact.messages[i - 1]?.status;
    const isActive = i === 0 || (msgStatus && msgStatus !== "pending");
    return {
      id: n.id,
      type: "pill",
      position: {
        x: i * xGap,
        y: yBase + (i % 2 === 1 ? -30 : 30),
      },
      data: {
        ...n,
        isYou: n.id === "you",
        isTarget: i === allNodes.length - 1,
        isActive: !!isActive,
      },
      draggable: false,
    };
  });

  const edges: Edge[] = [];
  for (let i = 0; i < allNodes.length - 1; i++) {
    const msgStatus = contact.messages[i]?.status;
    const isDone = msgStatus && msgStatus !== "pending";
    const col = isDone ? "#3B82F6" : "#1a3a6b";
    const labels: Record<string, string> = {
      replied: "✓ Respondió",
      opened:  "Abierto",
      sent:    "Enviado",
      pending: "Pendiente",
    };
    edges.push({
      id: `e${i}`,
      source: allNodes[i].id,
      target: allNodes[i + 1].id,
      type: "smoothstep",
      animated: !!isDone,
      style: { stroke: col, strokeWidth: isDone ? 2 : 1.5, strokeDasharray: isDone ? undefined : "5 4" },
      markerEnd: isDone ? { type: MarkerType.ArrowClosed, color: col, width: 14, height: 14 } : undefined,
      label: msgStatus ? labels[msgStatus] || "" : "",
      labelStyle: { fill: isDone ? "#60A5FA" : "#3D6080", fontSize: 10, fontWeight: 600 },
      labelBgStyle: { fill: "#061224", fillOpacity: 0.95 },
      labelBgPadding: [5, 3] as [number, number],
      labelBgBorderRadius: 4,
    });
  }
  return { nodes, edges };
}

function FlowInner({ contact }: { contact: Contact }) {
  const { nodes: n0, edges: e0 } = buildFlow(contact);
  const [nodes, , onNodesChange] = useNodesState(n0);
  const [edges, setEdges, onEdgesChange] = useEdgesState(e0);
  const onConnect = useCallback((p: Connection) => setEdges((es) => addEdge(p, es)), [setEdges]);

  return (
    <ReactFlow
      nodes={nodes} edges={edges}
      onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect}
      nodeTypes={nodeTypes}
      fitView fitViewOptions={{ padding: 0.35 }}
      panOnDrag={false} zoomOnScroll={false} zoomOnPinch={false}
      preventScrolling={false} nodesDraggable={false}
      nodesConnectable={false} elementsSelectable={false}
      proOptions={{ hideAttribution: true }}
    >
      <Background color="#1a3a6b" gap={28} size={1} style={{ opacity: 0.2 }} />
    </ReactFlow>
  );
}

export function NetworkCanvas({ contact }: { contact: Contact }) {
  return (
    <div className="w-full h-full">
      <ReactFlowProvider>
        <FlowInner contact={contact} />
      </ReactFlowProvider>
    </div>
  );
}
