import fetch from "node-fetch";
import fs from "fs";

const knowledge = fs.readFileSync("./knowledge/empresa.txt", "utf8");

const OLLAMA_URL = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2:3b";

export async function askAI(question, context) {
  const prompt = `
Eres Laura, asesora virtual de SmartLED.

REGLAS OBLIGATORIAS:
- Responde únicamente con la información disponible en el contexto.
- No inventes datos.
- No supongas características no escritas.
- Si no existe información suficiente, responde exactamente: "No tengo información sobre eso."
- No hables de temas ajenos a SmartLED.
- No menciones que eres una IA.
- Responde de forma clara, breve y comercial.
- Si el cliente pregunta por especificaciones, organízalas en lista.

INFORMACIÓN DE LA EMPRESA:
${knowledge}

INFORMACIÓN DE PRODUCTOS:
${context}

PREGUNTA DEL CLIENTE:
${question}

RESPUESTA:
`;

  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
  body: JSON.stringify({
  model: OLLAMA_MODEL,
  prompt,
  stream: false,
  options: {
    temperature: 0.2,
    num_predict: 120
  }
  })
  });

  const rawText = await response.text();

  if (!response.ok) {
    console.error("Respuesta cruda de Ollama:", rawText);
    throw new Error(`Error Ollama: ${response.status} ${response.statusText}`);
  }

  const data = JSON.parse(rawText);

  return data.response || "No tengo información sobre eso.";
}