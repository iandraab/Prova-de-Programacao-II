// Questão 3 - Produto Escalar de Vetores
// Autor: iandra Késsia de Brito Mesquita (581841)

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function lerArray(str) {
  str = str.trim().replace("[", "").replace("]", "");
  let partes = str.split(",");
  let arr = [];
  for (let i = 0; i < partes.length; i++) {
    let n = Number(partes[i].trim());
    if (isNaN(n)) return null;
    arr.push(n);
  }
  return arr;
}

function produtoEscalarVet(a, b) {
  if (a.length !== b.length) return null;
  let soma = 0;
  for (let i = 0; i < a.length; i++) {
    soma += a[i] * b[i];
  }
  return soma;
}

rl.question("Digite o primeiro vetor [n,n,n]: ", function (entrada1) {
  let a = lerArray(entrada1);
  if (!a) {
    console.log("Erro: valores inválidos no primeiro vetor.");
    rl.close();
    return;
  }

  rl.question("Digite o segundo vetor [n,n,n]: ", function (entrada2) {
    let b = lerArray(entrada2);
    if (!b) {
      console.log("Erro: valores inválidos no segundo vetor.");
      rl.close();
      return;
    }

    let resultado = produtoEscalarVet(a, b);
    if (resultado === null) {
      console.log("Erro: os vetores precisam ter o mesmo tamanho.");
    } else {
      console.log("Resultado: " + resultado);
    }
    rl.close();
  });
});
