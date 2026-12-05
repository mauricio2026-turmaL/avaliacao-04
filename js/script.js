// ==========================================================================
// Gelato Maré — interações
// 1) Menu hamburguer (mobile)
// 2) Resumo do pedido (adicionar/remover sabores)
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Menu hamburguer ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navPrincipal");

  menuToggle.addEventListener("click", function () {
    const aberto = nav.classList.toggle("ativo");
    menuToggle.classList.toggle("ativo");
    menuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  // Fecha o menu ao clicar em um link (melhora a navegação no mobile)
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("ativo");
      menuToggle.classList.remove("ativo");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Resumo do pedido ---------- */
  // Estrutura simples em memória. Cada item: { nome, preco }
  let pedido = [];

  const listaEl = document.getElementById("resumoLista");
  const totalEl = document.getElementById("resumoTotal");
  const botoesAdicionar = document.querySelectorAll(".botao-adicionar");

  function renderizarResumo() {
    listaEl.innerHTML = "";

    if (pedido.length === 0) {
      const vazio = document.createElement("li");
      vazio.className = "resumo-vazio";
      vazio.textContent = "Nenhum sabor adicionado ainda.";
      listaEl.appendChild(vazio);
      totalEl.textContent = "R$ 0";
      return;
    }

    let total = 0;

    pedido.forEach(function (item, indice) {
      total += item.preco;

      const li = document.createElement("li");
      li.textContent = item.nome + " ";

      const removerBtn = document.createElement("button");
      removerBtn.type = "button";
      removerBtn.innerHTML = "&times;";
      removerBtn.setAttribute("aria-label", "Remover " + item.nome);
      removerBtn.addEventListener("click", function () {
        pedido.splice(indice, 1);
        renderizarResumo();
      });

      li.appendChild(removerBtn);
      listaEl.appendChild(li);
    });

    totalEl.textContent = "R$ " + total;
  }

  botoesAdicionar.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const card = botao.closest(".card-sabor");
      const nome = card.dataset.nome;
      const preco = parseFloat(card.dataset.preco);

      pedido.push({ nome: nome, preco: preco });
      renderizarResumo();

      // Pequeno feedback visual no botão
      botao.textContent = "Adicionado";
      botao.classList.add("adicionado");
      setTimeout(function () {
        botao.textContent = "Adicionar";
        botao.classList.remove("adicionado");
      }, 900);
    });
  });

  /* ---------- Formulário de contato (placeholder) ---------- */
  const form = document.getElementById("formContato");
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    alert("Mensagem enviada! Em breve entraremos em contato.");
    form.reset();
  });

});
