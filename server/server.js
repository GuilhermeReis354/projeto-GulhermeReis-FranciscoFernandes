const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;
const FICHEIRO = path.join(__dirname, "jogos.json");
const PLATAFORMAS = ["PC", "PlayStation", "Xbox", "Switch"];

app.use(cors());
app.use(express.json());

// Carrega a lista do ficheiro para memória
let jogos = JSON.parse(fs.readFileSync(FICHEIRO, "utf-8"));

// Guarda a lista de volta no ficheiro
function save() {
  fs.writeFileSync(FICHEIRO, JSON.stringify(jogos, null, 2));
}

// GET /api/jogos -> 200 + array de itens
app.get("/api/jogos", (req, res) => {
  res.status(200).json(jogos);
});

app.post("/api/jogos", (req, res) => {
  const { name, platform, hours } = req.body;
  const nome = typeof name === "string" ? name.trim() : "";
  const horas = Number(hours);

  if (!nome || !PLATAFORMAS.includes(platform) || !Number.isFinite(horas) || horas < 0) {
    return res.status(400).json({ error: "Dados do jogo inválidos." });
  }

  const jogo = {
    id: jogos.reduce((maiorId, item) => Math.max(maiorId, item.id), 0) + 1,
    name: nome,
    platform,
    hours: horas,
  };

  jogos.push(jogo);
  save();
  res.status(201).json(jogo);
});

app.delete("/api/jogos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = jogos.findIndex((jogo) => jogo.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: "Jogo não encontrado." });
  }

  jogos.splice(indice, 1);
  save();
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});