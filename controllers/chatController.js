import { askAI } from "../services/aiService.js";

let history = [];

export async function chat(req, res) {

  try {

    const { message } = req.body;

    history.push(`Cliente: ${message}`);

    const response = await askAI(history.join("\n"));

    history.push(`Asistente: ${response}`);

    res.json({
      reply: response
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error procesando el mensaje"
    });

  }

}