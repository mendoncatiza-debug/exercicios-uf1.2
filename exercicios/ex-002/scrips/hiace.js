
// ==========================================================================
// A Hiace para o Interior
// ==========================================================================
// 1. Pedir o destino e definir nome e preço base com switch

const codigoDestino = Number(prompt("Escolha o destino (1 Assomada, 2 Tarrafal, 3 Pedra Badejo, 4 Cidade Velha):"));

let destino = "";
let precoBase = 0;
let destinoValido = true;

switch (codigoDestino) {
  case 1:
    destino = "Assomada";
    precoBase = 250;
    break;
  case 2:
    destino = "Tarrafal";
    precoBase = 500;
    break;
  case 3:
    destino = "Pedra Badejo";
    precoBase = 200;
    break;
  case 4:
    destino = "Cidade Velha";
    precoBase = 100;
    break;
  default:
    destinoValido = false;
    console.log("Esse destino não existe.");
}

// Só continua se o destino for válido
if (destinoValido) {
  // 2. Pedir idade, hora e bagagem grande
  const entradaIdade = prompt("Idade do passageiro:");
  const entradaHora = prompt("Hora da viagem (0 a 23):");
  const entradaBagagem = prompt("Leva bagagem grande? (s/n):")?.trim().toLowerCase();

  const idade = entradaIdade === null || entradaIdade.trim() === "" ? NaN : Number(entradaIdade);
  const hora = entradaHora === null || entradaHora.trim() === "" ? NaN : Number(entradaHora);

  // Validar idade (0 ou mais) e hora (0 a 23)
  if (Number.isNaN(idade) || idade < 0 || Number.isNaN(hora) || hora < 0 || hora > 23) {
    console.log("Erro: A idade ou a hora da viagem não são válidas.");
  } else {
    // 3. Calcular tarifa por idade
    let precoBilhete;
    let tarifa;

    if (idade < 5) {
      precoBilhete = 0;
      tarifa = "Grátis";
    } else if (idade < 12 || idade >= 65) {
      precoBilhete = precoBase / 2;
      tarifa = "Meia tarifa";
    } else {
      precoBilhete = precoBase;
      tarifa = "Tarifa normal";
    }

    // Extras: bagagem grande (+100) e viagem noturna (+50)
    const temBagagem = entradaBagagem === "s";
    const eNoturna = hora >= 19 || hora < 6;

    const taxaBagagem = temBagagem ? 100 : 0;
    const taxaNoturna = eNoturna ? 50 : 0;
    const total = precoBilhete + taxaBagagem + taxaNoturna;

    // 4. Mostrar o resumo
    console.log(`Destino: ${destino}`);
    console.log(`Hora: ${hora}h`);
    console.log(`Tarifa: ${tarifa}`);
    console.log(`Bagagem grande: ${temBagagem ? "Sim" : "Não"}`);
    console.log(`Viagem noturna: ${eNoturna ? "Sim" : "Não"}`);
    console.log(`Total: ${total} escudos`);
  }
}