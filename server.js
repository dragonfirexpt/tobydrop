import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let battlePlayers = [];

io.on("connection", socket => {

  socket.on("createBattle", () => {
    battlePlayers = [socket.id];
    socket.emit("battleMessage", "Battle criada, à espera de jogador...");
  });

  socket.on("joinBattle", () => {
    if (battlePlayers.length === 1) {
      battlePlayers.push(socket.id);
      io.emit("battleMessage", "Battle começou!");

      startBattle();
    } else {
      socket.emit("battleMessage", "Nenhuma battle disponível");
    }
  });

  socket.on("disconnect", () => {
    battlePlayers = battlePlayers.filter(id => id !== socket.id);
  });

});

function startBattle() {
  const items = ["Knife 🔪", "AK 🔫", "AWP 🎯", "Pistol 🔫"];
  const result1 = items[Math.floor(Math.random() * items.length)];
  const result2 = items[Math.floor(Math.random() * items.length)];

  io.emit("battleMessage", "Resultados:");
  io.emit("battleMessage", "Jogador 1: " + result1);
  io.emit("battleMessage", "Jogador 2: " + result2);
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("Online na porta " + PORT);
});
