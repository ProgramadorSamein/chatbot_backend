import fs from "fs";
import path from "path";
import { loadExcelData } from "./readExcel.js";

const outputDir = path.resolve("./data/processed");
const outputFile = path.join(outputDir, "products.json");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const products = loadExcelData();

fs.writeFileSync(outputFile, JSON.stringify(products, null, 2), "utf8");

console.log(`Archivo generado: ${outputFile}`);
console.log(`Productos guardados: ${products.length}`);