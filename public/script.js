const socket = io();
const battle = document.getElementById("battle");

document.getElementById("create").onclick = () => {
  socket.emit("createBattle");
};

document.getElementById("join").onclick = () => {
  socket.emit("joinBattle");
};

socket.on("battleMessage", msg => {
  battle.innerHTML += `<p>${msg}</p>`;
});
