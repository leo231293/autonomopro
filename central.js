// ─── SENHA DE ACESSO ───
const SENHA = "1234";

function verificarSenha() {
  const input = prompt("Digite a senha para acessar a central:");

  if (input === null) {
    window.location.href = "index.html";
    return false;
  }

  if (input !== SENHA) {
    alert("Senha incorreta!");
    window.location.href = "index.html";
    return false;
  }

  return true;
}

if (!verificarSenha()) {
  throw new Error("Acesso negado");
}

// ─── CENTRAL DE FEEDBACKS ───
let filtroAtivo = "todos";

function carregarCentral() {
  const feedbacks = JSON.parse(
    localStorage.getItem("autonomo_feedbacks") || "[]",
  );
  const aprovados = JSON.parse(
    localStorage.getItem("autonomo_aprovados") || "[]",
  );
  const lista = document.getElementById("central-lista");

  document.getElementById("total-pendentes").textContent = feedbacks.length;
  document.getElementById("total-aprovados").textContent = aprovados.length;

  const totalWhats = document.getElementById("total-whats");
  if (totalWhats) {
    totalWhats.textContent = localStorage.getItem("whats_cliques") || "0";
  }

  const filtrados =
    filtroAtivo === "todos"
      ? feedbacks
      : feedbacks.filter((fb) => fb.servico === filtroAtivo);

  if (!filtrados.length) {
    lista.innerHTML =
      '<p class="central-vazio">Nenhum feedback encontrado.</p>';
    return;
  }

  lista.innerHTML = filtrados
    .map(
      (fb) => `
        <div class="central-card" id="card-${fb.id}">
            <div class="central-card-info">
                <strong>${fb.nome}</strong>
                <span class="central-servico">${fb.servico}</span>
                <span class="central-data">${fb.data}</span>
                <div class="central-estrelas">${"★".repeat(fb.estrelas)}${"☆".repeat(5 - fb.estrelas)}</div>
                <p>${fb.texto}</p>
            </div>
            <div class="central-card-acoes">
                <button class="btn-aprovar" onclick="aprovar(${fb.id})">Aprovar</button>
                <button class="btn-rejeitar" onclick="rejeitar(${fb.id})">Rejeitar</button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Filtros
document.querySelectorAll(".filtro-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filtro-btn")
      .forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    filtroAtivo = btn.dataset.filtro;
    carregarCentral();
  });
});