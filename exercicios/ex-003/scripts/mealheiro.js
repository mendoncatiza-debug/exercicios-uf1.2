// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

function pedirNumeroPositivo(pergunta) {
  let resposta = prompt(pergunta);

  if (resposta === null) {
    return 0;
  }

  let numero = Number(resposta.trim());

  while (resposta.trim() === "" || Number.isNaN(numero) || numero <= 0) {
    resposta = prompt(pergunta);

    if (resposta === null) {
      return 0;
    }

    numero = Number(resposta.trim());
  }

  return numero;
}

function diasParaPoupar(objetivo, porDia) {
  let total = 0;
  let dias = 0;

  while (total < objetivo) {
    dias++;
    total += porDia;

    if (dias % 7 === 0) {
      total += 500;
      console.log("Semana " + (dias / 7) + ": " + total + " escudos");
    }
  }

  return dias;
}

function semanasEDias(dias) {
  const semanas = Math.floor(dias / 7);
  const diasRestantes = dias % 7;
  return semanas + " semana(s) e " + diasRestantes + " dia(s)";
}

const precoViagem = pedirNumeroPositivo("Qual é o preço da viagem?");
const poupancaDiaria = pedirNumeroPositivo("Quanto conseguem poupar por dia?");

if (precoViagem > 0 && poupancaDiaria > 0) {
  const dias = diasParaPoupar(precoViagem, poupancaDiaria);
  console.log("Precisam de " + dias + " dias: " + semanasEDias(dias));
}