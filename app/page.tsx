"use client";

import Link from "next/link";
import { Flame, Network, MessageSquare, Search, Check, ArrowRight, ChevronRight, Sparkles } from "lucide-react";

/* ── Nav ────────────────────────────────── */
function Nav() {
  return (
    <nav className="glass-nav fixed top-0 inset-x-0 z-50 flex items-center justify-between px-8 h-16">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-xl flex items-center justify-center"
          style={{
            background: "linear-gradient(160deg, #0a1a3e 0%, #1d4ed8 55%, #60a5fa 100%)",
            boxShadow: "0 0 18px rgba(59,130,246,0.6), 0 0 6px rgba(96,165,250,0.4)",
            border: "1px solid rgba(96,165,250,0.25)",
          }}>
          <Flame className="w-4 h-4" style={{ color: "#bfdbfe", filter: "drop-shadow(0 0 5px rgba(147,197,253,0.9))" }} />
        </div>
        <span className="text-sm font-bold tracking-tight" style={{ color: "#E2E8F0" }}>WarmIntro</span>
      </div>
      <div className="flex items-center gap-6">
        <a href="#features" className="text-sm transition-colors hover:text-b-300" style={{ color: "#4A7099" }}>Features</a>
        <a href="#pricing"  className="text-sm transition-colors hover:text-b-300" style={{ color: "#4A7099" }}>Precios</a>
        <Link href="/dashboard" className="text-sm transition-colors hover:text-b-300" style={{ color: "#4A7099" }}>Dashboard</Link>
        <Link href="/dashboard"
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #1a3a6b, #2563EB)", border: "1px solid rgba(59,130,246,0.45)", color: "#fff", boxShadow: "0 0 18px rgba(59,130,246,0.35)" }}>
          Empezar gratis <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </nav>
  );
}

/* ── Hero ───────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background orbs — need vibrant colors for glass to look good */}
      <div className="orb w-[600px] h-[600px] top-[-100px] left-[-100px]"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.22) 0%, transparent 70%)" }} />
      <div className="orb w-[500px] h-[500px] top-[20%] right-[-80px]"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 70%)" }} />
      <div className="orb w-[400px] h-[400px] bottom-[10%] left-[20%]"
        style={{ background: "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)" }} />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid-blue" style={{ backgroundSize: "32px 32px" }} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 glass-blue"
          style={{ color: "#60A5FA" }}>
          <Sparkles className="w-3 h-3" /> Powered by LangChain + LangGraph + LinkedIn MCP
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          style={{ color: "#E2E8F0", letterSpacing: "-0.03em" }}>
          Tu ruta directa a{" "}
          <span style={{
            background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 50%, #93C5FD 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 24px rgba(59,130,246,0.4))",
          }}>
            cualquier conexión
          </span>
          {" "}en LinkedIn
        </h1>

        <p className="text-lg mb-10 max-w-2xl mx-auto leading-relaxed" style={{ color: "#4A7099" }}>
          Mapeá conexiones de 1°, 2° y 3° grado. Encontrá el camino más corto a cada lead.
          Generá mensajes personalizados con AI para cada paso.
        </p>

        {/* CTAs */}
        <div className="flex items-center justify-center gap-4">
          <Link href="/dashboard"
            className="flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
              border: "1px solid rgba(59,130,246,0.5)",
              color: "#fff",
              boxShadow: "0 0 30px rgba(59,130,246,0.45), 0 0 60px rgba(59,130,246,0.15)",
            }}>
            Empezar gratis <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#how"
            className="flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-medium glass glass-hover"
            style={{ color: "#7CA3C8" }}>
            Ver cómo funciona
          </a>
        </div>

        {/* Path preview — glass nodes */}
        <div className="mt-16 flex items-center justify-center gap-2 flex-wrap">
          {[
            { label: "Tú", sub: "CEO · Paydece", active: true },
            { label: "María L.", sub: "CFO · MercadoLibre" },
            { label: "Pablo R.", sub: "Partner · Sequoia" },
            { label: "Santiago G.", sub: "MD · Kaszek", target: true },
          ].map((n, i, arr) => (
            <div key={n.label} className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <div
                  className={`px-4 py-2 rounded-full text-xs font-semibold ${n.target ? "" : n.active ? "glass-blue" : "glass"}`}
                  style={{
                    ...(n.target ? {
                      background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
                      border: "1px solid rgba(59,130,246,0.6)",
                      boxShadow: "0 0 20px rgba(59,130,246,0.5), 0 0 40px rgba(59,130,246,0.2)",
                      color: "#fff",
                    } : {}),
                    color: n.target ? "#fff" : n.active ? "#93C5FD" : "#4A7099",
                  }}
                >
                  {n.label}
                </div>
                <span className="text-xs mt-1.5" style={{ color: "#1E3A5F" }}>{n.sub}</span>
              </div>
              {i < arr.length - 1 && (
                <span className="text-xs mb-5" style={{ color: "#1a3a6b" }}>──→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Features ───────────────────────────── */
const features = [
  { icon: Search,        title: "Lead Generation",         desc: "Organizá leads por segmento. Inversores, clientes, advisors. Importá desde LinkedIn o agregá manualmente." },
  { icon: Network,       title: "Network Map",             desc: "Visualizá el camino más corto hasta tu objetivo. Canvas interactivo con 1°, 2° y 3° grado animados." },
  { icon: MessageSquare, title: "AI Messages (LangChain)", desc: "LangGraph genera mensajes personalizados para cada hop. Adapta tono según el rol y la relación de cada bridge." },
  { icon: Sparkles,      title: "LinkedIn MCP",            desc: "Sincronización en tiempo real con tu red de LinkedIn vía Model Context Protocol. Paths siempre actualizados." },
];

function Features() {
  return (
    <section id="features" className="relative py-28 px-6 max-w-5xl mx-auto overflow-hidden">
      {/* Section orb */}
      <div className="orb w-96 h-96 top-0 left-1/2 -translate-x-1/2"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)" }} />

      <div className="text-center mb-16 relative z-10">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#2563EB" }}>Features</p>
        <h2 className="text-3xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}>
          Todo lo que necesitás para hacer warm intros
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="glass glass-hover p-6 rounded-2xl">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 glass-blue"
              style={{ boxShadow: "0 0 16px rgba(59,130,246,0.2)" }}>
              <Icon className="w-5 h-5" style={{ color: "#60A5FA" }} />
            </div>
            <h3 className="text-base font-semibold mb-2" style={{ color: "#E2E8F0" }}>{title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#4A7099" }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── How It Works ───────────────────────── */
function HowItWorks() {
  return (
    <section id="how" className="relative py-28 px-6 max-w-4xl mx-auto overflow-hidden">
      <div className="orb w-80 h-80 bottom-0 right-0"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)" }} />

      <div className="text-center mb-16 relative z-10">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#2563EB" }}>Cómo funciona</p>
        <h2 className="text-3xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}>
          Tres pasos para llegar a cualquier persona
        </h2>
      </div>

      <div className="space-y-3 relative z-10">
        {[
          { n: "01", title: "Agregá tus leads",     desc: "Creá listas por segmento y agregá los contactos que querés alcanzar. Importá desde LinkedIn o buscá por nombre/empresa." },
          { n: "02", title: "AI mapea el camino",   desc: "LangGraph analiza tu red y encuentra el camino óptimo. Visualizás cada hop en el canvas con status en tiempo real." },
          { n: "03", title: "Enviá mensajes con AI",desc: "LangChain genera mensajes personalizados para cada paso. Revisás, ajustás y enviás. El workflow trackea cada respuesta." },
        ].map(({ n, title, desc }) => (
          <div key={n} className="glass glass-hover flex items-start gap-6 p-6 rounded-2xl">
            <span className="text-4xl font-bold shrink-0 leading-none" style={{
              background: "linear-gradient(135deg, #2563EB, #60A5FA)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>{n}</span>
            <div>
              <h3 className="text-base font-semibold mb-1" style={{ color: "#E2E8F0" }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#4A7099" }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Pricing ────────────────────────────── */
function Pricing() {
  return (
    <section id="pricing" className="relative py-28 px-6 max-w-3xl mx-auto overflow-hidden">
      <div className="orb w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)" }} />

      <div className="text-center mb-14 relative z-10">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#2563EB" }}>Precios</p>
        <h2 className="text-3xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}>Simple y transparente</h2>
        <p className="text-sm mt-2" style={{ color: "#4A7099" }}>Probá gratis. Cuando escales, pagás.</p>
      </div>

      <div className="grid grid-cols-2 gap-5 relative z-10">
        {/* Free */}
        <div className="glass p-8 rounded-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A7099" }}>Prueba gratuita</p>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-5xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.03em" }}>$0</span>
          </div>
          <p className="text-xs mb-8" style={{ color: "#4A7099" }}>Para siempre · Sin tarjeta</p>
          <ul className="space-y-3 mb-8">
            {["1 lista de contactos","Hasta 10 leads","Mapa de red visual","5 mensajes generados con AI"].map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: "#7CA3C8" }}>
                <Check className="w-3.5 h-3.5 shrink-0" style={{ color: "#3B82F6" }} /> {f}
              </li>
            ))}
          </ul>
          <Link href="/dashboard"
            className="block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80 glass glass-hover"
            style={{ color: "#7CA3C8" }}>
            Empezar gratis
          </Link>
        </div>

        {/* Pro */}
        <div className="glass-pro p-8 rounded-2xl relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
            style={{ background: "linear-gradient(135deg, #1a3a6b, #2563EB)", color: "#fff", boxShadow: "0 0 16px rgba(59,130,246,0.4)" }}>
            Acceso completo
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#60A5FA" }}>Pro</p>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-5xl font-bold" style={{ color: "#E2E8F0", letterSpacing: "-0.03em" }}>$20</span>
            <span className="text-sm mb-2" style={{ color: "#4A7099" }}>/ mes</span>
          </div>
          <p className="text-xs mb-8" style={{ color: "#4A7099" }}>Cancelá cuando quieras</p>
          <ul className="space-y-3 mb-8">
            {["Listas y contactos ilimitados","Mensajes AI ilimitados","AI path finding automático","LinkedIn MCP sync","Workflow completo con tracking","Soporte prioritario"].map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: "#7CA3C8" }}>
                <Check className="w-3.5 h-3.5 shrink-0" style={{ color: "#3B82F6" }} /> {f}
              </li>
            ))}
          </ul>
          <Link href="/dashboard"
            className="block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
              border: "1px solid rgba(59,130,246,0.45)",
              color: "#fff",
              boxShadow: "0 0 20px rgba(59,130,246,0.35)",
            }}>
            Empezar con Pro
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── CTA ────────────────────────────────── */
function CTA() {
  return (
    <section className="relative py-28 px-6 text-center overflow-hidden">
      <div className="orb w-[600px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)" }} />
      <div className="relative z-10 max-w-2xl mx-auto glass-pro p-14 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4" style={{ color: "#E2E8F0", letterSpacing: "-0.02em" }}>
          Empezá a conectar con quien importa
        </h2>
        <p className="text-base mb-8" style={{ color: "#4A7099" }}>
          Gratis para siempre en el plan básico. Sin tarjeta de crédito.
        </p>
        <Link href="/dashboard"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold transition-all hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #1a3a6b, #2563EB)",
            border: "1px solid rgba(59,130,246,0.5)",
            color: "#fff",
            boxShadow: "0 0 30px rgba(59,130,246,0.45), 0 0 60px rgba(59,130,246,0.15)",
          }}>
          Empezar gratis <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────── */
export default function LandingPage() {
  return (
    <div className="scene" style={{ minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <CTA />
      <footer className="py-8 px-8 flex items-center justify-between"
        style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(160deg, #0a1a3e 0%, #1d4ed8 60%, #60a5fa 100%)",
              boxShadow: "0 0 10px rgba(59,130,246,0.5)",
              border: "1px solid rgba(96,165,250,0.25)",
            }}>
            <Flame className="w-3 h-3" style={{ color: "#bfdbfe", filter: "drop-shadow(0 0 3px rgba(147,197,253,0.8))" }} />
          </div>
          <span className="text-sm font-semibold" style={{ color: "#E2E8F0" }}>WarmIntro</span>
        </div>
        <p className="text-xs" style={{ color: "#1E3A5F" }}>Powered by LangChain · LangGraph · LinkedIn MCP · Claude</p>
        <div className="flex gap-5">
          {["Privacidad", "Términos", "Contacto"].map((l) => (
            <a key={l} href="#" className="text-xs transition-colors hover:text-b-300" style={{ color: "#1E3A5F" }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
