import {loadExcelData} from "./readExcel.js";

const data = loadExcelData();
console.log(JSON.stringify(data, null, 2));