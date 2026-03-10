import { askAI } from "../services/aiService.js";
import { searchInfo } from "../rag/searchData.js";
import { searchKnowledge } from "../rag/searchKnowledge.js";

export async function chat(req,res){

 try{

 const { message } = req.body;
 const greetings =["hola","buenas","buenos dias","buenas tardes","hello","hi"];
 // buscar en knowledge
 const knowledgeAnswer = searchKnowledge(message);

  if(greetings.includes(message.toLowerCase().trim())){
 return res.json({
  reply:"¡Hola! ¿En qué puedo ayudarte?"
 });
}

 if(knowledgeAnswer){
  return res.json({reply:knowledgeAnswer});
 }

 // buscar en excel
 const excelData = searchInfo(message);

 if(excelData.length === 0){
  return res.json({
   reply:"No tengo información sobre eso."
  });
 }

 const response = await askAI(message,JSON.stringify(excelData,null,2));

 res.json({
  reply:response
 });

 }catch(error){

 console.error(error);

 res.status(500).json({
 error:"Error procesando el mensaje"
 });

 }

}