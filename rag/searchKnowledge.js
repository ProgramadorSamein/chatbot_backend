import fs from "fs";

const knowledge = fs.readFileSync("./knowledge/empresa.txt", "utf8");

function normalize(text = "") {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function searchKnowledge(question) {
  const q = normalize(question);

  if (
    q.includes("servicio") ||
    q.includes("servicios") ||
    q.includes("soporte") ||
    q.includes("mantenimiento") ||
    q.includes("instalacion") ||
    q.includes("asesoria")
  ) {
    return "SmartLED ofrece servicios de instalación, mantenimiento, asesoría técnica y soporte técnico para pantallas LED.";
  }

  if (
    q.includes("producto") ||
    q.includes("productos") ||
    q.includes("pantallas") ||
    q.includes("que vende") ||
    q.includes("que ofrecen")
  ) {
    return "SmartLED ofrece pantallas LED publicitarias interiores, pantallas LED exteriores, pantallas LED para eventos y sistemas de control para pantallas LED.";
  }

  if (
    q.includes("empresa") ||
    q.includes("smartled") ||
    q.includes("quienes son")
  ) {
    return "SmartLED es una empresa especializada en soluciones de pantallas LED publicitarias.";
  }

  return null;
}