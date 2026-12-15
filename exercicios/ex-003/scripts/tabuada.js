// ==========================================================================
// A Tabuada
// ==========================================================================

// pedir numero de 1 a 10
function pedirNumeroDe1a10() {
  let numero;

  do {
    let texto = prompt("Que tabuada querem ver? (1 a 10)");

    // se clicar em cancelar devolve 0
    if (texto === null) {
      return 0;
    }

    if (texto.trim() === "") {
      numero = NaN;
    } else {
      numero = Number(texto);
    }
  } while (!Number.isInteger(numero) || numero < 1 || numero > 10);

  return numero;
}

// mostrar a tabuada
function mostrarTabuada(numero) {
  for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
  }
}

// somar os resultados da tabuada
function somarTabuada(numero) {
  let soma = 0;

  for (let i = 1; i <= 10; i++) {
    soma = soma + (numero * i);
  }

  return soma;
}

// mostrar os pares e saltar os impares
function mostrarResultadosPares(numero) {
  for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;

    if (resultado % 2 !== 0) {
      continue;
    }

    console.log(resultado);
  }
}

// usar as funcoes
let numero = pedirNumeroDe1a10();

if (numero !== 0) {
  mostrarTabuada(numero);
  let soma = somarTabuada(numero);
  console.log("A soma da tabuada do " + numero + " é " + soma + ".");
  mostrarResultadosPares(numero);
}

