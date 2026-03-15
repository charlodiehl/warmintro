import { generateText } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY ?? "",
});

const TYPE_INSTRUCTIONS: Record<string, string> = {
  "intro-ask":    "Pedís a un contacto en común que te haga una introducción. Tono amigable, breve, menciona la conexión en común.",
  "warm-message": "Primer mensaje al target después de que alguien te introdujo. Menciona quién te conectó, presentate en 1 oración.",
  "follow-up":    "Follow-up a un mensaje que no tuvo respuesta. Tono liviano, no insistente, agregá algo de valor o curiosidad.",
  "direct":       "Mensaje directo al objetivo final. Sos presentado por alguien, sé específico sobre por qué querés conectar.",
};

export async function POST(req: Request) {
  const { from, to, toTitle, type, target, context } = await req.json();

  if (!process.env.OPENROUTER_API_KEY) {
    // Demo fallback when no API key
    return Response.json({
      text: `Hola ${to.split(" ")[0]}, espero que estés muy bien. Te escribo porque ${context?.slice(0, 80)}... ¿Tenés 20 minutos para charlar esta semana?`,
    });
  }

  const typeInstruction = TYPE_INSTRUCTIONS[type] ?? TYPE_INSTRUCTIONS["warm-message"];

  const { text } = await generateText({
    model: openrouter("moonshotai/kimi-2.5"),
    system: `Sos un experto en warm introductions de LinkedIn para founders latinoamericanos.
Generás mensajes cortos, personalizados y profesionales en español rioplatense (tuteo, vos/te).
Máximo 4 oraciones. Sin emojis. Sin saludos genéricos. Sin clichés de "espero que estés bien".
El mensaje debe sonar genuino, no como template.`,
    prompt: `Contexto: ${typeInstruction}

De: ${from}
Para: ${to} (${toTitle})
${target ? `Target final que queremos alcanzar: ${target}` : ""}
Referencia del mensaje anterior: ${context}

Generá el mensaje:`,
  });

  return Response.json({ text });
}
