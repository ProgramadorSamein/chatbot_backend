import { askAI } from "../services/aiService.js";
import { searchInfo, findExactProduct } from "../rag/searchData.js";
import { searchKnowledge } from "../rag/searchKnowledge.js";

function normalize(text = "") {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function isGreeting(text) {
  const q = normalize(text);
  return [
    "hola",
    "holas",
    "buenas",
    "buenos dias",
    "buenas tardes",
    "buenas noches",
    "hello",
    "hi"
  ].includes(q);
}

function isPersonalMessage(text) {
  const q = normalize(text);
  return [
    "como estas",
    "estas activo",
    "quien eres",
    "como te llamas",
    "que puedes hacer"
  ].some(p => q.includes(p));
}

function isExactSpecQuestion(text) {
  const q = normalize(text);

  const hasProduct = /\blw[\s-]?\d+\b/.test(q);
  const asksSpecs =
    q.includes("especific") ||
    q.includes("resolucion") ||
    q.includes("brillo") ||
    q.includes("peso") ||
    q.includes("consumo") ||
    q.includes("voltaje") ||
    q.includes("ficha") ||
    q.includes("caracteristicas") ||
    q.includes("tamano") ||
    q.includes("medida") ||
    q.includes("pitch");

  return hasProduct && asksSpecs;
}

function formatProductResponse(product) {
  const lines = [];

  lines.push(`Claro, estas son las especificaciones de ${product.producto}:`);

  if (product.tipo_pantalla) lines.push(`• Tipo de pantalla: ${product.tipo_pantalla}`);
  if (product.referencia) lines.push(`• Referencia: ${product.referencia}`);
  if (product.resolucion) lines.push(`• Resolución: ${product.resolucion}`);
  if (product.tamano_fisico) lines.push(`• Tamaño físico: ${product.tamano_fisico}`);
  if (product.pitch) lines.push(`• Pitch: ${product.pitch}`);
  if (product.md_size) lines.push(`• Md Size: ${product.md_size}`);
  if (product.tecnologia_led) lines.push(`• Tecnología LED: ${product.tecnologia_led}`);
  if (product.brillo) lines.push(`• Brillo: ${product.brillo}`);
  if (product.nivel_de_color) lines.push(`• Nivel de color: ${product.nivel_de_color}`);
  if (product.frecuencia_de_refresco) lines.push(`• Frecuencia de refresco: ${product.frecuencia_de_refresco}`);
  if (product.angulo_de_vision) lines.push(`• Ángulo de visión: ${product.angulo_de_vision}`);
  if (product.proteccion_ambiental) lines.push(`• Protección ambiental: ${product.proteccion_ambiental}`);
  if (product.consumo_maximo) lines.push(`• Consumo máximo: ${product.consumo_maximo}`);
  if (product.consumo_promedio) lines.push(`• Consumo promedio: ${product.consumo_promedio}`);
  if (product.voltaje_de_operacion) lines.push(`• Voltaje de operación: ${product.voltaje_de_operacion}`);
  if (product.peso_pantalla) lines.push(`• Peso de pantalla: ${product.peso_pantalla}`);
  if (product.estructura) lines.push(`• Estructura: ${product.estructura}`);
  if (product.controladora) lines.push(`• Controladora: ${product.controladora}`);
  if (product.modelo_interno) lines.push(`• Modelo interno: ${product.modelo_interno}`);
  if (product.especificaciones_modelo) lines.push(`• Especificaciones del modelo: ${product.especificaciones_modelo}`);
  if (product.metodo_de_control) lines.push(`• Método de control: ${product.metodo_de_control}`);
  if (product.instalacion) lines.push(`• Instalación: ${product.instalacion}`);

  return lines.join("\n");
}

function detectRequestedField(text) {
  const q = normalize(text);

  if (q.includes("resolucion")) return "resolucion";
  if (q.includes("brillo") || q.includes("nits")) return "brillo";
  if (q.includes("peso")) return "peso_pantalla";
  if (q.includes("voltaje")) return "voltaje_de_operacion";
  if (q.includes("consumo max")) return "consumo_maximo";
  if (q.includes("consumo promedio")) return "consumo_promedio";
  if (q.includes("consumo")) return "consumo_maximo";
  if (q.includes("pitch")) return "pitch";
  if (q.includes("tamano") || q.includes("medida")) return "tamano_fisico";
  if (q.includes("instalacion")) return "instalacion";
  if (q.includes("nivel de color")) return "nivel_de_color";
  if (q.includes("frecuencia")) return "frecuencia_de_refresco";
  if (q.includes("angulo")) return "angulo_de_vision";
  if (q.includes("proteccion")) return "proteccion_ambiental";
  if (q.includes("controladora")) return "controladora";

  return null;
}

function formatSingleFieldResponse(product, field) {
  const labels = {
    resolucion: "resolución",
    brillo: "brillo",
    peso_pantalla: "peso",
    voltaje_de_operacion: "voltaje de operación",
    consumo_maximo: "consumo máximo",
    consumo_promedio: "consumo promedio",
    pitch: "pitch",
    tamano_fisico: "tamaño físico"
  };

  if (!product[field]) {
    return `No encontré ese dato específico para ${product.producto}.`;
  }

  return `La ${labels[field]} de ${product.producto} es: ${product[field]}`;
}

export async function chat(req, res) {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.json({ reply: "Por favor escribe tu consulta." });
    }

    if (isGreeting(message)) {
      return res.json({
        reply: "¡Hola! Soy Laura, tu asistente virtual de SmartLED. ¿En qué puedo ayudarte?"
      });
    }

    if (isPersonalMessage(message)) {
      return res.json({
        reply: "Soy Laura, la asistente virtual de SmartLED. Puedo ayudarte con productos, servicios y especificaciones técnicas de SmartLED."
      });
    }

    // const knowledgeAnswer = searchKnowledge(message);
if (isExactSpecQuestion(message)) {
  const exactProduct = findExactProduct(message);

  if (exactProduct) {
    const requestedField = detectRequestedField(message);

    if (requestedField) {
      return res.json({
        reply: formatSingleFieldResponse(exactProduct, requestedField)
      });
    }

    return res.json({
      reply: formatProductResponse(exactProduct)
    });
  }

  return res.json({
    reply: "No encontré una ficha exacta para ese producto."
  });
}

    // CONSULTA ABIERTA -> BÚSQUEDA + IA
    const results = searchInfo(message);

    if (!results.length) {
      return res.json({
        reply: "No tengo información sobre eso."
      });
    }

    const context = JSON.stringify(results, null, 2);
    const aiReply = await askAI(message, context);

    return res.json({
      reply: aiReply || "No tengo información sobre eso."
    });

  } catch (error) {
    console.error("Error en chatController:", error);
    return res.status(500).json({
      reply: "Ocurrió un error procesando tu consulta."
    });
  }
}