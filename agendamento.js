// ─── AGENDAMENTO - ENVIO VIA WHATSAPP ───
const form = document.getElementById("agendamento-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // ─── COLETA OS DADOS ───
  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  const email = document.getElementById("email").value;
  const servico = document.getElementById("servico").value;
  const urgencia = document.getElementById("urgencia").value;
  const descricao = document.getElementById("descricao").value;
  const data = document.getElementById("data").value;
  const periodo = document.getElementById("periodo").value;
  const rua = document.getElementById("rua").value;
  const bairro = document.getElementById("bairro").value;
  const cidade = document.getElementById("cidade").value;

  // ─── FORMATA A DATA ───
  const dataFormatada = new Date(data + "T00:00:00");
  const dia = dataFormatada.toLocaleDateString("pt-BR");

  // ─── MONTA A MENSAGEM ───
  const mensagem = `Olá! Gostaria de agendar uma visita.

*Nome:* ${nome}
*Telefone:* ${telefone}
*E-mail:* ${email}

*Serviço:* ${servico}
*Urgência:* ${urgencia}
*Descrição:* ${descricao}

*Data preferida:* ${dia}
*Período:* ${periodo}
*Endereço:* ${rua} - ${bairro} - ${cidade}`;

  // ─── ENVIA PARA O WHATSAPP ───
  const numero = "5551981743397";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  const sucesso = document.getElementById("agendamento-sucesso");
  sucesso.classList.add("visivel");

  setTimeout(() => {
    window.open(url, "_blank");
  }, 1000);
});
