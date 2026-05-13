export function calcularTotal(gastos) {
  return gastos.reduce((total, gasto) => {
    return total + gasto.valor;
  }, 0);
}

export function calcularPorCategoria(gastos, categoria) {
  return gastos
    .filter(gasto => gasto.categoria === categoria)
    .reduce((total, gasto) => total + gasto.valor, 0);
}