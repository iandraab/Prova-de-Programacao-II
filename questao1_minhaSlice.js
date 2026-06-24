// Questão 1 - minhaSlice(arr, inicio, fim)
// Autor: Iandra Késsia de Brito Mesquita (581841)

function minhaSlice(arr, inicio, fim) {
  if (!Array.isArray(arr)) return null;
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || isNaN(arr[i])) return null;
  }

  let len = arr.length;

  if (inicio === undefined) inicio = 0;
  if (fim === undefined) fim = len;

  if (typeof inicio !== "number" || isNaN(inicio)) return [];
  if (typeof fim !== "number" || isNaN(fim)) return [];

  inicio = Math.trunc(inicio);
  fim = Math.trunc(fim);

  if (inicio < 0) inicio = len + inicio;
  if (fim < 0) fim = len + fim;

  if (inicio < 0) inicio = 0;
  if (fim > len) fim = len;

  let resultado = [];
  for (let i = inicio; i < fim; i++) {
    resultado.push(arr[i]);
  }
  return resultado;
}

// testes
let arr = [1, 2, 3, 4, 5];

console.log(minhaSlice(arr, 0, 2));
console.log(minhaSlice(arr, -2));
console.log(minhaSlice(arr, 1.5, 4));
console.log(minhaSlice(arr, "a", 3));
console.log(minhaSlice([1, "x", 3]));
