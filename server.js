import express from "express";
import cors from "cors";
import chatRoutes from "./routes/ChatRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Servidor del chatbot funcionando");
});

app.use("/chat", chatRoutes);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// server.timeout = 5000;