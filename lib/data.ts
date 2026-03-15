export type ConnectionDegree = 1 | 2 | 3;
export type MessageStatus = "pending" | "sent" | "opened" | "replied" | "meeting";
export type ContactStatus = "not-started" | "in-progress" | "connected" | "meeting-set" | "closed";

export interface NetworkNode {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  color: string;
  degree?: ConnectionDegree;
}

export interface MessageStep {
  id: string;
  step: number;
  to: string;
  toTitle: string;
  type: "intro-ask" | "warm-message" | "follow-up" | "direct";
  subject: string;
  preview: string;
  status: MessageStatus;
  date: string | null;
  daysAfter?: number;
}

export interface Contact {
  id: string;
  listId: string;
  name: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  avatar: string;
  avatarColor: string;
  degree: ConnectionDegree;
  mutualConnections: number;
  status: ContactStatus;
  priority: "high" | "medium" | "low";
  notes: string;
  linkedinUrl: string;
  tags: string[];
  path: {
    you: NetworkNode;
    bridges: NetworkNode[];
    target: NetworkNode;
  };
  messages: MessageStep[];
  createdAt: string;
}

export interface ContactList {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  count: number;
  connected: number;
  inProgress: number;
}

// ── Contact Lists
export const contactLists: ContactList[] = [
  {
    id: "inversores",
    name: "Inversores VC",
    description: "VCs y angels para ronda Serie A",
    color: "#3B82F6",
    icon: "briefcase",
    count: 24,
    connected: 8,
    inProgress: 7,
  },
  {
    id: "family-office",
    name: "Family Office",
    description: "Gestores de patrimonio familiar",
    color: "#8B5CF6",
    icon: "landmark",
    count: 15,
    connected: 3,
    inProgress: 5,
  },
  {
    id: "clientes-saas",
    name: "Clientes SaaS",
    description: "CFOs y CTOs de empresas objetivo",
    color: "#06B6D4",
    icon: "target",
    count: 42,
    connected: 18,
    inProgress: 12,
  },
  {
    id: "asesores",
    name: "Advisors",
    description: "Potenciales board members y mentores",
    color: "#F59E0B",
    icon: "star",
    count: 9,
    connected: 2,
    inProgress: 3,
  },
];

// ── Mock Contacts
export const contacts: Contact[] = [
  {
    id: "1",
    listId: "inversores",
    name: "Santiago Gomez",
    title: "Managing Partner",
    company: "Kaszek Ventures",
    location: "Buenos Aires, Argentina",
    industry: "Venture Capital",
    avatar: "SG",
    avatarColor: "#3B82F6",
    degree: 3,
    mutualConnections: 14,
    status: "in-progress",
    priority: "high",
    notes: "Muy activo en DeFi y fintech LATAM. Publicó artículo sobre embedded finance hace 2 semanas.",
    linkedinUrl: "#",
    tags: ["DeFi", "Fintech", "LATAM", "Serie A"],
    path: {
      you: { id: "you", name: "Carlos Diehl", title: "CEO", company: "Paydece", avatar: "CD", color: "#06B6D4" },
      bridges: [
        { id: "b1", name: "María López", title: "CFO", company: "Mercado Libre", avatar: "ML", color: "#8B5CF6", degree: 1 },
        { id: "b2", name: "Pablo Rodríguez", title: "Partner", company: "Sequoia Capital", avatar: "PR", color: "#6366F1", degree: 2 },
      ],
      target: { id: "t1", name: "Santiago Gomez", title: "Managing Partner", company: "Kaszek Ventures", avatar: "SG", color: "#3B82F6" },
    },
    messages: [
      {
        id: "m1", step: 1, to: "María López", toTitle: "CFO at Mercado Libre",
        type: "intro-ask", subject: "Intro request para Pablo Rodríguez",
        preview: "Hola María, espero que estés muy bien. Te escribo porque vi que conocés a Pablo Rodríguez de Sequoia...",
        status: "replied", date: "2026-03-08", daysAfter: 0,
      },
      {
        id: "m2", step: 2, to: "Pablo Rodríguez", toTitle: "Partner at Sequoia",
        type: "warm-message", subject: "Intro de parte de María - Paydece",
        preview: "Hola Pablo, María López me recomendó conectarme con vos. Estamos construyendo la infraestructura de pagos...",
        status: "opened", date: "2026-03-11", daysAfter: 3,
      },
      {
        id: "m3", step: 3, to: "Pablo Rodríguez", toTitle: "Partner at Sequoia",
        type: "follow-up", subject: "Follow-up — Paydece × Kaszek",
        preview: "Hola Pablo, quería hacer un follow-up de mi mensaje anterior. ¿Tenés 20 minutos para charlar?",
        status: "sent", date: "2026-03-14", daysAfter: 3,
      },
      {
        id: "m4", step: 4, to: "Santiago Gomez", toTitle: "Managing Partner at Kaszek",
        type: "direct", subject: "Paydece — Embedded Finance LATAM",
        preview: "Hola Santiago, Pablo Rodríguez me conectó con vos. En Paydece estamos resolviendo...",
        status: "pending", date: null, daysAfter: 5,
      },
    ],
    createdAt: "2026-03-01",
  },
  {
    id: "2",
    listId: "inversores",
    name: "Luciana Torres",
    title: "Investment Director",
    company: "Andreessen Horowitz",
    location: "San Francisco, CA",
    industry: "Venture Capital",
    avatar: "LT",
    avatarColor: "#8B5CF6",
    degree: 2,
    mutualConnections: 8,
    status: "in-progress",
    priority: "high",
    notes: "Enfocada en fintech LATAM. Habló en Finnosummit 2025.",
    linkedinUrl: "#",
    tags: ["a16z", "Fintech", "Web3"],
    path: {
      you: { id: "you", name: "Carlos Diehl", title: "CEO", company: "Paydece", avatar: "CD", color: "#06B6D4" },
      bridges: [
        { id: "b1", name: "Javier Morales", title: "CTO", company: "Nubank", avatar: "JM", color: "#22C55E", degree: 1 },
      ],
      target: { id: "t2", name: "Luciana Torres", title: "Investment Director", company: "a16z", avatar: "LT", color: "#8B5CF6" },
    },
    messages: [
      {
        id: "m1", step: 1, to: "Javier Morales", toTitle: "CTO at Nubank",
        type: "intro-ask", subject: "Favor — intro a Luciana Torres",
        preview: "Javier, cómo estás! Vi que conocés a Luciana Torres de a16z. Estaría buenísimo...",
        status: "sent", date: "2026-03-13", daysAfter: 0,
      },
      {
        id: "m2", step: 2, to: "Luciana Torres", toTitle: "Investment Director at a16z",
        type: "warm-message", subject: "Paydece — Fintech Infrastructure LATAM",
        preview: "Hola Luciana, Javier Morales me conectó con vos...",
        status: "pending", date: null, daysAfter: 2,
      },
    ],
    createdAt: "2026-03-10",
  },
  {
    id: "3",
    listId: "inversores",
    name: "Rodrigo Baer",
    title: "Co-Founder & Partner",
    company: "Redpoint eventures",
    location: "São Paulo, Brasil",
    industry: "Venture Capital",
    avatar: "RB",
    avatarColor: "#F59E0B",
    degree: 2,
    mutualConnections: 22,
    status: "meeting-set",
    priority: "high",
    notes: "Reunión agendada para el 20/03. Enfocado en B2B SaaS LATAM.",
    linkedinUrl: "#",
    tags: ["B2B", "SaaS", "Brasil"],
    path: {
      you: { id: "you", name: "Carlos Diehl", title: "CEO", company: "Paydece", avatar: "CD", color: "#06B6D4" },
      bridges: [
        { id: "b1", name: "Ana García", title: "Co-Founder", company: "Pomelo", avatar: "AG", color: "#F59E0B", degree: 1 },
      ],
      target: { id: "t3", name: "Rodrigo Baer", title: "Co-Founder", company: "Redpoint", avatar: "RB", color: "#F59E0B" },
    },
    messages: [
      {
        id: "m1", step: 1, to: "Ana García", toTitle: "Co-Founder at Pomelo",
        type: "intro-ask", subject: "Intro a Rodrigo Baer",
        preview: "Ana! Espero que estés genial. ¿Podés hacerme una intro con Rodrigo?",
        status: "replied", date: "2026-03-05",
      },
      {
        id: "m2", step: 2, to: "Rodrigo Baer", toTitle: "Partner at Redpoint",
        type: "warm-message", subject: "Paydece — intro de Ana García",
        preview: "Hola Rodrigo, Ana me pasó tu contacto. Somos la infraestructura de pagos...",
        status: "replied", date: "2026-03-08",
      },
      {
        id: "m3", step: 3, to: "Rodrigo Baer", toTitle: "Partner at Redpoint",
        type: "follow-up", subject: "Confirmación reunión 20/03",
        preview: "Perfecto Rodrigo, agendo para el 20/03 a las 10am. Te mando el link de Zoom.",
        status: "replied", date: "2026-03-12",
      },
    ],
    createdAt: "2026-03-01",
  },
  {
    id: "4",
    listId: "family-office",
    name: "Alejandro Bulgheroni",
    title: "CIO",
    company: "B Capital Family Office",
    location: "Buenos Aires, Argentina",
    industry: "Family Office",
    avatar: "AB",
    avatarColor: "#6366F1",
    degree: 3,
    mutualConnections: 5,
    status: "not-started",
    priority: "medium",
    notes: "Gestiona USD 2B en activos. Interesado en alternativas de inversión en crypto.",
    linkedinUrl: "#",
    tags: ["Family Office", "Crypto", "Alternativos"],
    path: {
      you: { id: "you", name: "Carlos Diehl", title: "CEO", company: "Paydece", avatar: "CD", color: "#06B6D4" },
      bridges: [
        { id: "b1", name: "Federico Vega", title: "Partner", company: "Balanz Capital", avatar: "FV", color: "#6366F1", degree: 1 },
        { id: "b2", name: "Martín Prieto", title: "MD", company: "Patria Investments", avatar: "MP", color: "#8B5CF6", degree: 2 },
      ],
      target: { id: "t4", name: "Alejandro Bulgheroni", title: "CIO", company: "B Capital", avatar: "AB", color: "#6366F1" },
    },
    messages: [
      {
        id: "m1", step: 1, to: "Federico Vega", toTitle: "Partner at Balanz",
        type: "intro-ask", subject: "Intro a Martín Prieto",
        preview: "Fede! ¿Cómo estás? Quería pedirte un favor...",
        status: "pending", date: null,
      },
      {
        id: "m2", step: 2, to: "Martín Prieto", toTitle: "MD at Patria",
        type: "warm-message", subject: "Paydece — intro de Federico",
        preview: "Hola Martín, te escribo de parte de Federico Vega...",
        status: "pending", date: null,
      },
      {
        id: "m3", step: 3, to: "Alejandro Bulgheroni", toTitle: "CIO at B Capital",
        type: "direct", subject: "Paydece × Family Offices",
        preview: "Hola Alejandro, Martín Prieto me conectó con vos...",
        status: "pending", date: null,
      },
    ],
    createdAt: "2026-03-12",
  },
  {
    id: "5",
    listId: "clientes-saas",
    name: "Valentina Cruz",
    title: "CFO",
    company: "Tiendanube",
    location: "Buenos Aires, Argentina",
    industry: "E-commerce",
    avatar: "VC",
    avatarColor: "#06B6D4",
    degree: 2,
    mutualConnections: 31,
    status: "connected",
    priority: "high",
    notes: "Ya conectamos en LinkedIn. Interesada en soluciones de pago internacional.",
    linkedinUrl: "#",
    tags: ["E-commerce", "Pagos", "CFO"],
    path: {
      you: { id: "you", name: "Carlos Diehl", title: "CEO", company: "Paydece", avatar: "CD", color: "#06B6D4" },
      bridges: [
        { id: "b1", name: "Diego Noriega", title: "Co-Founder", company: "Nuvemshop", avatar: "DN", color: "#06B6D4", degree: 1 },
      ],
      target: { id: "t5", name: "Valentina Cruz", title: "CFO", company: "Tiendanube", avatar: "VC", color: "#06B6D4" },
    },
    messages: [
      {
        id: "m1", step: 1, to: "Diego Noriega", toTitle: "Co-Founder at Nuvemshop",
        type: "intro-ask", subject: "Intro a Valentina Cruz",
        preview: "Diego, cómo va! ¿Podés presentarme a Valentina de Tiendanube?",
        status: "replied", date: "2026-02-20",
      },
      {
        id: "m2", step: 2, to: "Valentina Cruz", toTitle: "CFO at Tiendanube",
        type: "warm-message", subject: "Paydece para Tiendanube — pagos internacionales",
        preview: "Hola Valentina, Diego me conectó con vos. En Paydece resolvemos pagos crypto para e-commerce...",
        status: "replied", date: "2026-02-25",
      },
    ],
    createdAt: "2026-02-15",
  },
];

export function getContactsByListId(listId: string): Contact[] {
  return contacts.filter((c) => c.listId === listId);
}

export function getContactById(id: string): Contact | undefined {
  return contacts.find((c) => c.id === id);
}

export const statusConfig: Record<ContactStatus, { label: string; color: string; bg: string }> = {
  "not-started":  { label: "Sin iniciar",    color: "#475569", bg: "rgba(71,85,105,0.15)" },
  "in-progress":  { label: "En progreso",    color: "#3B82F6", bg: "rgba(59,130,246,0.15)" },
  "connected":    { label: "Conectado",      color: "#22C55E", bg: "rgba(34,197,94,0.15)" },
  "meeting-set":  { label: "Reunión agendada", color: "#F59E0B", bg: "rgba(245,158,11,0.15)" },
  "closed":       { label: "Cerrado",        color: "#8B5CF6", bg: "rgba(139,92,246,0.15)" },
};

export const messageStatusConfig: Record<MessageStatus, { label: string; color: string; icon: string }> = {
  pending: { label: "Pendiente", color: "#475569", icon: "⏳" },
  sent:    { label: "Enviado",   color: "#3B82F6", icon: "📤" },
  opened:  { label: "Abierto",  color: "#F59E0B", icon: "👁" },
  replied: { label: "Respondió",color: "#22C55E", icon: "✅" },
  meeting: { label: "Reunión",  color: "#8B5CF6", icon: "🗓" },
};
