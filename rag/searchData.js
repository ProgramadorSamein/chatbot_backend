import fs from "fs";
import path from "path";

const dataPath = path.resolve("./data/processed/products.json");

// Cargar una sola vez en memoria
let PRODUCTS = [];

try {
  const raw = fs.readFileSync(dataPath, "utf8");
  PRODUCTS = JSON.parse(raw);
  console.log(`Productos cargados: ${PRODUCTS.length}`);
} catch (err) {
  console.error("Error cargando products.json:", err.message);
}

// ---------------- NORMALIZAR ----------------
function normalize(text = "") {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// ---------------- EXTRAER PRODUCTO ----------------
function extractProductCode(question = "") {
  const q = normalize(question);
  const match = q.match(/\blw[\s-]?(\d+)\b/i);
  if (!match) return null;
  return `lw-${match[1]}`;
}

// ---------------- BUSCAR EXACTO ----------------
export function findExactProduct(question) {
  const productCode = extractProductCode(question);

  if (!productCode) return null;

  return (
    PRODUCTS.find(item => normalize(item.producto) === productCode) || null
  );
}

// ---------------- BUSCAR GENERAL (SIN IA) ----------------
export function searchInfo(question) {
  const q = normalize(question);

  const words = q.split(" ").filter(w => w.length > 1);

  const scored = PRODUCTS.map(item => {
    const text = normalize(JSON.stringify(item));
    let score = 0;

    // coincidencia directa por producto
    if (item.producto && q.includes(normalize(item.producto))) {
      score += 10;
    }

    // coincidencia por palabras
    for (const word of words) {
      if (text.includes(word)) score++;
    }

    return { item, score };
  });

  return scored
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 1) 
    .map(r => r.item);
}