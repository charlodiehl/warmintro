import { Briefcase, Landmark, Target, Star, List } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  landmark:  Landmark,
  target:    Target,
  star:      Star,
};

interface ListIconProps {
  name: string;
  /** "sm" = sidebar (24px box), "md" = list header (32px box, default), "lg" = detail page (40px box) */
  size?: "sm" | "md" | "lg";
  active?: boolean;
}

const sizeMap = {
  sm: { box: 24, icon: 12 },
  md: { box: 32, icon: 15 },
  lg: { box: 40, icon: 18 },
};

export function ListIcon({ name, size = "md", active = false }: ListIconProps) {
  const Icon = iconMap[name] ?? List;
  const { box, icon } = sizeMap[size];

  return (
    <div
      style={{
        width: box,
        height: box,
        borderRadius: Math.round(box * 0.32),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: active
          ? "linear-gradient(145deg, #1d4ed8 0%, #3b82f6 100%)"
          : "linear-gradient(145deg, #0d2550 0%, #1a3a6b 60%, #2563eb 100%)",
        border: `1px solid ${active ? "rgba(96,165,250,0.45)" : "rgba(59,130,246,0.22)"}`,
        boxShadow: active
          ? "0 0 16px rgba(59,130,246,0.55), inset 0 1px 0 rgba(255,255,255,0.12)"
          : "0 0 10px rgba(37,99,235,0.3), inset 0 1px 0 rgba(255,255,255,0.07)",
        backdropFilter: "blur(8px)",
      }}
    >
      <Icon
        style={{
          width: icon,
          height: icon,
          color: active ? "#bfdbfe" : "#93c5fd",
          filter: `drop-shadow(0 0 ${active ? 5 : 3}px rgba(147,197,253,0.7))`,
        }}
        strokeWidth={1.8}
      />
    </div>
  );
}
