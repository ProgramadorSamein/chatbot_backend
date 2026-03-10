import fs from "fs";

const knowledge = fs.readFileSync("./knowledge/empresa.txt","utf8");

export function searchKnowledge(question){

 const q = question.toLowerCase();

 if(q.includes("servicio") || q.includes("soporte")){
  return "SmartLED ofrece servicios de instalación, mantenimiento, asesoría técnica y soporte técnico para pantallas LED.";
 }

 if(q.includes("productos")){
  return "SmartLED ofrece pantallas LED publicitarias interiores, pantallas LED exteriores, pantallas LED para eventos y sistemas de control para pantallas LED.";
 }

 return null;

}