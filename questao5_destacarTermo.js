// Questão 5 - destacarTermo(texto, termo)
// Autor: Iandra Késsia de Brito Mesquita (581841)

function destacarTermo(texto, termo) {
  if (typeof texto !== "string" || typeof termo !== "string") return -1;
  if (!texto.includes(termo)) return null;

  let resultado = "";
  let i = 0;

  while (i < texto.length) {
    if (texto.substring(i, i + termo.length) === termo) {
      resultado += "<mark>" + termo + "</mark>";
      i += termo.length;
    } else {
      resultado += texto[i];
      i++;
    }
  }

  return resultado;
}

// testes
console.log(destacarTermo("A prototipagem é essencial.", "prototipagem"));

console.log(
  destacarTermo("JavaScript é ótimo. JavaScript é versátil.", "JavaScript"),
);

console.log(destacarTermo("Olá, mundo!", "Python"));

console.log(destacarTermo("Texto qualquer", 42));
