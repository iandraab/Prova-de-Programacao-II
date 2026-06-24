// Questão 4 - Produto de Matrizes (Dot Product)
// Autor: Iandra Késsia de Brito Mesquita (581841)

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const perguntas = [];

function lerLinha(str) {
  str = str.trim().replace("[", "").replace("]", "");
  let partes = str.split(",");
  let linha = [];
  for (let i = 0; i < partes.length; i++) {
    let n = Number(partes[i].trim());
    if (isNaN(n)) return null;
    linha.push(n);
  }
  return linha;
}

function dotProduct(A, B) {
  let linhasA = A.length;
  let colsA = A[0].length;
  let linhasB = B.length;
  let colsB = B[0].length;

  if (colsA !== linhasB) return null;

  let C = [];
  for (let i = 0; i < linhasA; i++) {
    C[i] = [];
    for (let j = 0; j < colsB; j++) {
      C[i][j] = 0;
      for (let k = 0; k < colsA; k++) {
        C[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return C;
}

function lerMatriz(nome, linhas, cols, callback) {
  let matriz = [];
  let i = 0;

  function lerProximaLinha() {
    if (i === linhas) {
      callback(matriz);
      return;
    }
    rl.question(
      "Linha " + (i + 1) + " da matriz " + nome + " [n,n,...]: ",
      function (entrada) {
        let linha = lerLinha(entrada);
        if (!linha || linha.length !== cols) {
          console.log("Entrada inválida. Tente novamente.");
          lerProximaLinha();
          return;
        }
        matriz.push(linha);
        i++;
        lerProximaLinha();
      },
    );
  }
  lerProximaLinha();
}

rl.question("Linhas da matriz A: ", function (r1) {
  rl.question("Colunas da matriz A: ", function (r2) {
    let linhasA = parseInt(r1);
    let colsA = parseInt(r2);

    lerMatriz("A", linhasA, colsA, function (A) {
      rl.question("Linhas da matriz B: ", function (r3) {
        rl.question("Colunas da matriz B: ", function (r4) {
          let linhasB = parseInt(r3);
          let colsB = parseInt(r4);

          lerMatriz("B", linhasB, colsB, function (B) {
            let C = dotProduct(A, B);
            if (!C) {
              console.log(
                "Erro: número de colunas de A deve ser igual ao número de linhas de B.",
              );
            } else {
              console.log("Resultado C = A x B:");
              for (let i = 0; i < C.length; i++) {
                console.log(C[i]);
              }
            }
            rl.close();
          });
        });
      });
    });
  });
});
