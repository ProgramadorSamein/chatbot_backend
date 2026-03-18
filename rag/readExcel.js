import XLSX from "xlsx";
import fs from "fs";
import path from "path";

function normalizeText(text = "") {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function cleanKey(text = "") {
  return normalizeText(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, "_");
}

function parseProductHeader(text = "") {
  const raw = normalizeText(text);
  const match = raw.match(/LW[-\s]?(\d+)/i);
  if (!match) return null;

  return {
    producto: `LW-${match[1]}`,
    pitch_ficha: raw.includes("1,86") ? "1,86" : null
  };
}

function parseBlock(rows, labelCol, valueCol) {
  let current = null;
  const products = [];

  for (const row of rows) {
    const label = normalizeText(row[labelCol] || "");
    const value = normalizeText(row[valueCol] || "");

    if (!label && !value) continue;

    // encabezado tipo: FICHA TECNICA | LW-116" Pitch: 1,86
    if (label.toUpperCase().includes("FICHA TECNICA")) {
      const header = parseProductHeader(value);
      if (header) {
        if (current) products.push(current);
        current = { ...header };
        continue;
      }
    }

    // si no hay producto activo, saltar
    if (!current) continue;
    if (!label || !value) continue;

    const key = cleanKey(label);

    if (!key) continue;

    // No sobrescribir el identificador comercial
    if (key === "modelo") {
      current.modelo_interno = value;
    } else {
      current[key] = value;
    }
  }

  if (current) products.push(current);

  return products;
}

export function loadExcelData() {
  const dataDir = path.resolve("./data/raw");

  if (!fs.existsSync(dataDir)) return [];

  const files = fs.readdirSync(dataDir)
    .filter(file => file.endsWith(".xlsx") || file.endsWith(".xls"));

  const all = [];

  for (const file of files) {
    const filePath = path.join(dataDir, file);
    const workbook = XLSX.readFile(filePath);

    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

      // recorrer bloques: [0,1], [3,4], [6,7], [9,10], etc.
      for (let col = 0; col < 40; col += 3) {
        const products = parseBlock(rows, col, col + 1);

        for (const item of products) {
          all.push({
            ...item,
            _source_file: file,
            _sheet: sheetName
          });
        }
      }
    }
  }

  return all;
}