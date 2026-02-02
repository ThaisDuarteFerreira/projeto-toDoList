const botaoAdd = document.querySelector(".botao-adicionar");
const campoAdd = document.querySelector("input");
const listaTarefas = document.querySelector(".lista-tarefas");

function addTarefa(event) {
  if (campoAdd.value.length > 0) {
    const novoElemento = document.createElement("li");

    listaTarefas.appendChild(novoElemento);
    novoElemento.innerText = campoAdd.value;

    const botaoRemover = document.createElement("button");
    novoElemento.appendChild(botaoRemover);
    botaoRemover.innerText = "X";
    botaoRemover.addEventListener("click", () => {
      novoElemento.remove();
    });
    campoAdd.value = "";
  }
}

function salvarTarefas() {
  const tarefas = [];

  document.querySelectorAll(".lista-tarefas li").forEach((li) => {
    tarefas.push(li.firstChild.textContent);
  });

  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregarTarefas() {
  const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas")) || [];

  tarefasSalvas.forEach((texto) => {
    const li = document.createElement("li");
    li.textContent = texto;

    const botao = document.createElement("button");
    botao.textContent = "X";

    botao.addEventListener("click", () => {
      li.remove();
      salvarTarefas();
    });

    li.appendChild(botao);
    listaTarefas.appendChild(li);
  });
}

carregarTarefas();

botaoAdd.addEventListener("click", addTarefa);
botaoAdd.addEventListener("click", salvarTarefas);
