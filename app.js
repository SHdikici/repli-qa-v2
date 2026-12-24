import { routeQuestion } from "./router.js";

const QUICK = [
  "JWT alg none saldırısı",
  "Canary ve shadow rollout",
  "Diferansiyel parite testi",
  "KVKK veri minimizasyonu",
  "Bugün hava nasıl olacak?",
];

let catalog = null;

function show(res) {
  const box = document.getElementById("resultBox");
  box.hidden = false;
  box.className = res.usedFallback ? "result-box fallback" : "result-box";
  box.innerHTML = `
    <span class="badge">${res.item.topic}</span>
    <h3 style="margin:8px 0 6px;font-size:18px;">${res.item.title}</h3>
    <p style="margin:0;font-size:14px;color:#334155;">${res.item.summary}</p>
    <div class="result-meta">ID: <code>${res.item.id}</code> • Aşama: <code>${res.stage}</code> • Skor: <b>${res.score}</b></div>
  `;
}

async function init() {
  catalog = await (await fetch("./catalog.json")).json();
  document.getElementById("quickRow").innerHTML = QUICK.map((q) => `<button type="button" class="chip" data-q="${q}">${q}</button>`).join("");
  document.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
    document.getElementById("qInput").value = b.dataset.q;
    show(routeQuestion(b.dataset.q, catalog));
  }));
  document.getElementById("askForm").addEventListener("submit", (e) => {
    e.preventDefault();
    show(routeQuestion(document.getElementById("qInput").value, catalog));
  });
  document.getElementById("catalogList").innerHTML = catalog.items.map((i) => `<article class="cat-item"><small>${i.topic}</small><strong>${i.title}</strong><p>${i.summary}</p></article>`).join("");
}
init();
