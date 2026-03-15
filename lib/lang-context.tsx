"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Lang = "es" | "en";

const T = {
  es: {
    dashboard:        "Dashboard",
    leadGen:          "Lead Generation",
    myLists:          "MIS LISTAS",
    newList:          "Nueva lista",
    settings:         "Ajustes",
    goodMorning:      "Buen día",
    inProgress:       "en progreso",
    meetingScheduled: "reunión agendada",
    thisWeek:         "esta semana",
    totalLeads:       "Total leads",
    connected:        "Conectados",
    meetings:         "Reuniones",
    contactLists:     "Listas de contactos",
    recentActivity:   "Actividad reciente",
    nextStep:         "Próximo paso",
    viewRoute:        "Ver ruta",
    searchContacts:   "Buscar contactos...",
    filter:           "Filtrar",
    addLead:          "Agregar lead",
    addFirstLead:     "Agregar primer lead",
    msgWorkflow:      "Workflow de mensajes",
    inCommon:         "en común",
    notes:            "NOTAS",
    tags:             "TAGS",
    degree1:          "1° grado",
    degree2:          "2° grado",
    degree3:          "3° grado",
    networkMap:       "Mapa de red",
    noContacts:       "Aún no hay contactos en esta lista",
    noContactsSub:    "Agregá tu primer lead para comenzar",
    generalProgress:  "Progreso general",
    back:             "Dashboard",
    // status labels
    notStarted:       "Sin iniciar",
    enProgreso:       "En progreso",
    connectedLabel:   "Conectado",
    meetingSet:       "Reunión",
    closed:           "Cerrado",
    // message status
    pending:          "Pendiente",
    sent:             "Enviado",
    opened:           "Abierto",
    replied:          "Respondió",
    meeting:          "Reunión",
    // workflow
    introAsk:         "Pedido de intro",
    warmMsg:          "Mensaje cálido",
    followUp:         "Follow-up",
    direct:           "Mensaje directo",
    para:             "PARA",
    asunto:           "ASUNTO",
    mensaje:          "MENSAJE",
    generarAI:        "Generar con AI",
    regenerar:        "Regenerar",
    generando:        "Generando...",
    enviar:           "Enviar",
    generadoAI:       "Generado con AI",
    stepsCompleted:   (done: number, total: number) => `${done} de ${total} pasos completados`,
    // landing
    pricingTitle:     "Simple y transparente",
    pricingSubtitle:  "Probá gratis. Cuando escales, pagás.",
    freeLabel:        "Prueba gratuita",
    foreverFree:      "Para siempre · Sin tarjeta",
    startFree:        "Empezar gratis",
    cancelAnytime:    "Cancelá cuando quieras",
    startPro:         "Empezar con Pro",
    fullAccess:       "Acceso completo",
  },
  en: {
    dashboard:        "Dashboard",
    leadGen:          "Lead Generation",
    myLists:          "MY LISTS",
    newList:          "New list",
    settings:         "Settings",
    goodMorning:      "Good morning",
    inProgress:       "in progress",
    meetingScheduled: "meeting scheduled",
    thisWeek:         "this week",
    totalLeads:       "Total leads",
    connected:        "Connected",
    meetings:         "Meetings",
    contactLists:     "Contact lists",
    recentActivity:   "Recent activity",
    nextStep:         "Next step",
    viewRoute:        "View route",
    searchContacts:   "Search contacts...",
    filter:           "Filter",
    addLead:          "Add lead",
    addFirstLead:     "Add first lead",
    msgWorkflow:      "Message workflow",
    inCommon:         "in common",
    notes:            "NOTES",
    tags:             "TAGS",
    degree1:          "1st degree",
    degree2:          "2nd degree",
    degree3:          "3rd degree",
    networkMap:       "Network map",
    noContacts:       "No contacts in this list yet",
    noContactsSub:    "Add your first lead to get started",
    generalProgress:  "Overall progress",
    back:             "Dashboard",
    // status labels
    notStarted:       "Not started",
    enProgreso:       "In progress",
    connectedLabel:   "Connected",
    meetingSet:       "Meeting",
    closed:           "Closed",
    // message status
    pending:          "Pending",
    sent:             "Sent",
    opened:           "Opened",
    replied:          "Replied",
    meeting:          "Meeting",
    // workflow
    introAsk:         "Intro request",
    warmMsg:          "Warm message",
    followUp:         "Follow-up",
    direct:           "Direct message",
    para:             "TO",
    asunto:           "SUBJECT",
    mensaje:          "MESSAGE",
    generarAI:        "Generate with AI",
    regenerar:        "Regenerate",
    generando:        "Generating...",
    enviar:           "Send",
    generadoAI:       "Generated with AI",
    stepsCompleted:   (done: number, total: number) => `${done} of ${total} steps completed`,
    // landing
    pricingTitle:     "Simple and transparent",
    pricingSubtitle:  "Try for free. Pay when you scale.",
    freeLabel:        "Free trial",
    foreverFree:      "Forever free · No credit card",
    startFree:        "Start for free",
    cancelAnytime:    "Cancel anytime",
    startPro:         "Get Pro",
    fullAccess:       "Full access",
  },
} as const;

type Translations = typeof T.es;

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const Ctx = createContext<LangCtx>({
  lang: "es",
  setLang: () => {},
  t: T.es,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const stored = localStorage.getItem("wi-lang") as Lang | null;
    if (stored === "en" || stored === "es") setLangState(stored);
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("wi-lang", l);
  }

  return <Ctx.Provider value={{ lang, setLang, t: T[lang] }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}
