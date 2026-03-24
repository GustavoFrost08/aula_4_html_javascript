const form = document.getElementById("form-inspecao");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const setor = document.getElementById("setor").value;
  const descricao = document.getElementById("descricao").value.trim();
  const termos = document.getElementById("termos").checked;
  const prioridade = document.querySelector('input[name="prioridade"]:checked');

  if (nome === "") {
    mensagem.textContent = "Preencha o nome.";
    return;
  }

  if (email === "") {
    mensagem.textContent = "Preencha o e-mail.";
    return;
  }

  if (setor === "") {
    mensagem.textContent = "Preencha o setor.";
    return;
  }

  if (!prioridade) {
    mensagem.textContent = "Selecione uma prioridade.";
    return;
  }

   if (descricao.lenght < 10) {
    mensagem.textContent = "A descrição deve ter ao menos 10 caracteres.";
    return;
  }

  if (!termos) {
    mensagem.textContent = 'Marque a confirmação dos dados.'
    return;
  }

  mensagem.textContent = 'Formulária validade com sucesso'
});