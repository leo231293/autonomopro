// ─── FEEDBACK ───
const estrelas = document.querySelectorAll("#estrelas span");
let estrelaSelecionada = 0;

if (estrelas.length) {
  estrelas.forEach((estrela) => {
    estrela.addEventListener("mouseover", () => {
      destacarEstrelas(parseInt(estrela.dataset.valor));
    });
    estrela.addEventListener("mouseout", () => {
      destacarEstrelas(estrelaSelecionada);
    });
    estrela.addEventListener("click", () => {
      estrelaSelecionada = parseInt(estrela.dataset.valor);
      destacarEstrelas(estrelaSelecionada);
    });
  });
}

function destacarEstrelas(valor) {
  estrelas.forEach((estrela) => {
    estrela.classList.toggle("ativo", parseInt(estrela.dataset.valor) <= valor);
  });
}

const fbBtn = document.getElementById("fb-btn");
if (fbBtn) {
  fbBtn.addEventListener("click", () => {
    const nome = document.getElementById("fb-nome").value.trim();
    const servico = document.getElementById("fb-servico").value;
    const texto = document.getElementById("fb-texto").value.trim();
    const sucesso = document.getElementById("fb-sucesso");

    if (!nome || !servico || !texto || !estrelaSelecionada) {
      alert("Por favor preencha todos os campos e selecione uma avaliação!");
      return;
    }

    const feedback = {
      id: Date.now(),
      nome,
      servico,
      texto,
      estrelas: estrelaSelecionada,
      data: new Date().toLocaleDateString("pt-BR"),
    };

    const feedbacks = JSON.parse(
      localStorage.getItem("autonomo_feedbacks") || "[]",
    );
    feedbacks.push(feedback);
    localStorage.setItem("autonomo_feedbacks", JSON.stringify(feedbacks));

    document.getElementById("fb-nome").value = "";
    document.getElementById("fb-servico").value = "";
    document.getElementById("fb-texto").value = "";
    estrelaSelecionada = 0;
    destacarEstrelas(0);

    sucesso.classList.add("visivel");
    setTimeout(() => sucesso.classList.remove("visivel"), 4000);
  });
}

// ─── CARREGAR DEPOIMENTOS APROVADOS ───
function carregarDepoimentos() {
  const aprovados = JSON.parse(
    localStorage.getItem("autonomo_aprovados") || "[]",
  );
  const grid = document.querySelector(".depoimentos-grid");
  if (!grid || !aprovados.length) return;

  grid.innerHTML = aprovados
    .map(
      (fb) => `
        <div class="depoimento-card">
            <p class="depoimento-texto">"${fb.texto}"</p>
            <div class="depoimento-autor">
                <strong>${fb.nome}</strong>
                <span>${fb.servico}</span>
            </div>
        </div>
    `,
    )
    .join("");
}

carregarDepoimentos();
