import XLSX from "xlsx";

export function loadExcelData() {

 const files = [
  "./data/Cuadro_Solicitud_Info_Chatbot_SmartLed_v2_prueba.xlsx",
  "./data/Ficha_Tecnica _TV_LED_Gabinete_960x960.xlsx"
 ];

 let allData = [];

 files.forEach(file => {

  const workbook = XLSX.readFile(file);

  const sheetName = workbook.SheetNames[0];

  const sheet = workbook.Sheets[sheetName];

  const data = XLSX.utils.sheet_to_json(sheet);

  allData = allData.concat(data);

  console.log("DATOS CARGADOS DEL EXCEL:");
  console.log(allData.slice(0,3));
 });

 return allData;
}
