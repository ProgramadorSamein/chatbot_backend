import { loadExcelData } from "./readExcel.js";

const data = loadExcelData();

function normalize(text){
 return text
  .toLowerCase()
  .replace(",",".")
  .replace("-"," ")
  .replace(/\s+/g," ");
}

export function searchInfo(question){

 const q = normalize(question);

 const words = q.split(" ");

 const results = data.filter(row => {

  const rowText = normalize(JSON.stringify(row));

  return words.some(word => rowText.includes(word));

 });

 return results.slice(0,5);

}