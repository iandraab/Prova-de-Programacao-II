// Questão 2 - minhaIndexOf(arr, valor, inicio)
// Autor: Iandra Késsia de Brito Mesquita (581841)

function minhaIndexOf(arr, valor, inicio) {
  if (!Array.isArray(arr)) return -1;
  if (valor === undefined) return -1;

  let len = arr.length;

  if (inicio === undefined) inicio = 0;
  if (typeof inicio !== "number" || isNaN(inicio)) inicio = 0;

  inicio = Math.trunc(inicio);
  if (inicio < 0) inicio = len + inicio;
  if (inicio < 0) inicio = 0;

  for (let i = inicio; i < len; i++) {
    if (arr[i] === valor) return i;
  }
  return -1;
}

// testes
let arr = [10, 20, 30, 20, 40];

console.log(minhaIndexOf(arr, 20));
console.log(minhaIndexOf(arr, 20, 2));
console.log(minhaIndexOf(arr, 99));
console.log(minhaIndexOf(arr, 20, -3));
console.log(minhaIndexOf("texto", 20));
