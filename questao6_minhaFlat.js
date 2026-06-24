// Questão 6 - minhaFlat(arr)
// Autor: Iandra Késsia de Brito Mesquita (581841)

function minhaFlat(arr) {
  if (!Array.isArray(arr)) return null;

  let resultado = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      let sub = minhaFlat(arr[i]);
      for (let j = 0; j < sub.length; j++) {
        resultado.push(sub[j]);
      }
    } else {
      resultado.push(arr[i]);
    }
  }

  return resultado;
}

// testes
console.log(minhaFlat([1, 2, 3]));
console.log(minhaFlat([1, [2, [3, 4], 5], 6]));
console.log(minhaFlat([1, [2, [3, [4, [5]]]]]));
console.log(minhaFlat("não sou array"));
console.log(minhaFlat(42));
