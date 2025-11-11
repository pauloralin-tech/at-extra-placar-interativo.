let scoreA = 0;
let scoreB = 0;
let nameA = "";
let nameB = "";

const nameAElement = document.getElementById("nameA");
const nameBElement = document.getElementById("nameB");
const scoreAElement = document.getElementById("scoreA");
const scoreBElement = document.getElementById("scoreB");
const eventList = document.getElementById("eventList");
const scoreboard = document.getElementById("scoreboard");
const historyDiv = document.getElementById("history");
const resetButton = document.getElementById("reset");

document.getElementById("startGame").onclick = () => {
  const inputA = document.getElementById("teamA").value.trim();
  const inputB = document.getElementById("teamB").value.trim();

  if (!inputA || !inputB) {
    alert("Digite o nome das duas equipes!");
    return;
  }

  nameA = inputA;
  nameB = inputB;

  nameAElement.textContent = nameA;
  nameBElement.textContent = nameB;

  document.querySelector(".team-selection").classList.add("hidden");
  scoreboard.classList.remove("hidden");
  historyDiv.classList.remove("hidden");
  resetButton.classList.remove("hidden");
};

function updateScore(team, points) {
  const now = new Date();
  const time = now.toLocaleTimeString("pt-BR", { hour12: false });

  if (team === "A") {
    scoreA = Math.max(0, scoreA + points);
    scoreAElement.textContent = scoreA;
    addEvent(`${nameA} marcou ${points > 0 ? "+" + points : points} — ${time} (Total: ${scoreA})`);
  } else {
    scoreB = Math.max(0, scoreB + points);
    scoreBElement.textContent = scoreB;
    addEvent(`${nameB} marcou ${points > 0 ? "+" + points : points} — ${time} (Total: ${scoreB})`);
  }
}

function addEvent(text) {
  const li = document.createElement("li");
  li.textContent = text;
  eventList.prepend(li);
}

resetButton.onclick = () => {
  if (confirm("Deseja reiniciar o placar?")) {
    scoreA = 0;
    scoreB = 0;
    scoreAElement.textContent = "0";
    scoreBElement.textContent = "0";
    eventList.innerHTML = "";
  }
};
