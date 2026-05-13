console.log("JS FUNFA")

import { Gasto } from "./classes.js";
import { calcularTotal, calcularPorCategoria } from "./utils.js";

const botao = document.getElementById("adicionar");

const valorInput = document.getElementById("valor");
const categoriaInput = document.getElementById("categoria");

let gastos = [];

botao.addEventListener("click", () => {

  const valor = Number(valorInput.value);
  const categoria = categoriaInput.value;

  // Validação
  if (valor <= 0 || isNaN(valor)) {
    alert("Digite um valor válido");
    return;
  }

  // Cria objeto
  const novoGasto = new Gasto(valor, categoria);

  // Adiciona no array
  gastos.push(novoGasto);

  atualizarTela();

  valorInput.value = "";
});

function atualizarTela() {

  document.getElementById("alimentacao").innerText =
    `Alimentação: R$ ${calcularPorCategoria(gastos, "alimentacao").toFixed(2)}`;

  document.getElementById("transporte").innerText =
    `Transporte: R$ ${calcularPorCategoria(gastos, "transporte").toFixed(2)}`;

  document.getElementById("lazer").innerText =
    `Lazer: R$ ${calcularPorCategoria(gastos, "lazer").toFixed(2)}`;

  document.getElementById("outros").innerText =
    `Outros: R$ ${calcularPorCategoria(gastos, "outros").toFixed(2)}`;

  document.getElementById("total").innerText =
    `Total: R$ ${calcularTotal(gastos).toFixed(2)}`;
}