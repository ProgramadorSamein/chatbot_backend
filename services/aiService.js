import fetch from "node-fetch";
import fs from "fs";

const knowledge = fs.readFileSync("./knowledge/empresa.txt","utf8");

export async function askAI(question, context){

const prompt = `
Eres Laura, la asistente virtual de SmartLED.

Responde como un asesor humano de SmartLED.
Usa un tono natural y amable.
No menciones que eres una IA.
No inventes información.

Usa EXCLUSIVAMENTE la información proporcionada.

Si la respuesta no aparece en la información responde exactamente:

"No tengo información sobre eso."

INFORMACIÓN DE LA EMPRESA:
${knowledge}

INFORMACIÓN DE PRODUCTOS (BASE DE DATOS):
${context}

PREGUNTA DEL CLIENTE:
${question}

RESPUESTA:
`;

const response = await fetch("http://localhost:11434/api/generate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
model:"llama3.2:1b",
prompt,
stream:false
})

});

const data = await response.json();

return data.response;

}