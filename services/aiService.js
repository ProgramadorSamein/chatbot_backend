import fetch from "node-fetch";
import fs from "fs";

const knowledge = fs.readFileSync("./knowledge/empresa.txt", "utf8");

export async function askAI(question) {

  const prompt = `
Eres el asistente oficial de SmartLED.

Usa EXCLUSIVAMENTE la información proporcionada.

Si la respuesta no está en la información, responde exactamente:

"No tengo información sobre eso."

Información de la empresa:
${knowledge}

Pregunta:
${question}
`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama3.2:1b",
      prompt,
      stream: false
    })
  });

  const data = await response.json();

  return data.response;
}