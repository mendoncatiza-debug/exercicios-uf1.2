// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

// Escrevam o vosso código por baixo desta linha

  // Elementos do DOM
const formInscricao = document.querySelector("#inscricao");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoIdade = document.querySelector("#idade");
const campoPercurso = document.querySelector("#percurso");
const campoTelefone = document.querySelector("#telefone");
const campoRegulamento = document.querySelector("#regulamento");

const elementoPreco = document.querySelector("#preco");
const elementoMensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const fraseSemInscritos = document.querySelector("#sem-inscritos");

const camposValidados = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento
];

// Regras de Validação
function validarNome(valor) {
  if (valor.trim().length < 3) {
    return "Escrevam o nome (pelo menos 3 letras).";
  }
  return "";
}

function validarEmail(valor) {
  if (valor.trim() === "") {
    return "Escrevam o e-mail.";
  }
  const posArroba = valor.indexOf("@");
  if (valor.includes(" ") || posArroba <= 0 || posArroba === valor.length - 1) {
    return "Escrevam um e-mail como ana@exemplo.cv.";
  }
  return "";
}

function validarIdade(valor) {
  if (valor.trim() === "") {
    return `A idade tem de ser um número inteiro de ${IDADE_MINIMA} a ${IDADE_MAXIMA}.`;
  }
  const idade = Number(valor);
  if (!Number.isInteger(idade) || idade < IDADE_MINIMA || idade > IDADE_MAXIMA) {
    return `A idade tem de ser um número inteiro de ${IDADE_MINIMA} a ${IDADE_MAXIMA}.`;
  }
  return "";
}

function validarPercurso(percurso, idade) {
  if (percurso === "") {
    return "Escolham o percurso.";
  }
  if (percurso === "10 km" && validarIdade(idade) === "" && Number(idade) < IDADE_MINIMA_10KM) {
    return `O percurso de 10 km é só a partir dos ${IDADE_MINIMA_10KM} anos.`;
  }
  return "";
}

function validarTelefone(valor) {
  if (valor.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }
  for (let i = 0; i < valor.length; i++) {
    if (valor[i] < "0" || valor[i] > "9") {
      return "O telefone só pode ter algarismos.";
    }
  }
  return "";
}

function validarRegulamento(marcado) {
  if (!marcado) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }
  return "";
}
function validarCampo(campo) {
  let erro = "";

  if (campo.id === "nome") {
    erro = validarNome(campo.value);
  } else if (campo.id === "email") {
    erro = validarEmail(campo.value);
  } else if (campo.id === "idade") {
    erro = validarIdade(campo.value);
  } else if (campo.id === "percurso") {
    erro = validarPercurso(campo.value, campoIdade.value);
  } else if (campo.id === "telefone") {
    erro = validarTelefone(campo.value);
  } else if (campo.id === "regulamento") {
    erro = validarRegulamento(campo.checked);
  }

  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);
  paragrafoErro.textContent = erro;

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
    return false;
  } else {
    campo.removeAttribute("aria-invalid");
    return true;
  }
}

formInscricao.addEventListener("submit", function (evento) {
  evento.preventDefault();
  elementoMensagem.textContent = "";

  let primeiroCampoErrado = null;

  for (const campo of camposValidados) {
    const estaValido = validarCampo(campo);
    if (!estaValido && primeiroCampoErrado === null) {
      primeiroCampoErrado = campo;
    }
  }

  if (primeiroCampoErrado !== null) {
    primeiroCampoErrado.focus();
    return;
  }
  inscrever();

});
// ====================================================================
// Missão 3: Preço e Validação em Tempo Real
// ====================================================================

function calcularPreco(percurso, idade) {
  const precoBase = PRECOS[percurso];
  if (Number(idade) < IDADE_MEIO_PRECO) {
    return precoBase / 2;
  }
  return precoBase;
}

function atualizarPreco() {
  if (campoPercurso.value === "" || validarIdade(campoIdade.value) !== "") {
    elementoPreco.textContent = "—";
    return;
  }
  const precoFinal = calcularPreco(campoPercurso.value, campoIdade.value);
  elementoPreco.textContent = precoFinal;
}

for (const campo of camposValidados) {
  campo.addEventListener("blur", function () {
    validarCampo(campo);
  });

  const tipoEvento = campo.tagName === "SELECT" || campo.type === "checkbox" ? "change" : "input";

  campo.addEventListener(tipoEvento, function () {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

    if (campo === campoIdade && campoPercurso.getAttribute("aria-invalid") === "true") {
      validarCampo(campoPercurso);
    }

    if (campo === campoIdade || campo === campoPercurso) {
      atualizarPreco();
    }
  });
}

atualizarPreco();
// ====================================================================
// Missão 4: Submissão, Inscrição e Lista de Inscritos
// ====================================================================

function desenharInscritos() {
  listaInscritos.innerHTML = "";

  if (inscritos.length === 0) {
    fraseSemInscritos.hidden = false;
    return;
  }

  fraseSemInscritos.hidden = true;

  for (const inscrito of inscritos) {
    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `Dorsal ${inscrito.dorsal}: ${inscrito.nome}, ${inscrito.percurso} (${inscrito.preco} escudos)`;

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.className = "botao botao-secundario";
    botaoRemover.textContent = "Remover";
    botaoRemover.setAttribute("aria-label", `Remover a inscrição de ${inscrito.nome}`);

    botaoRemover.addEventListener("click", function () {
      const indice = inscritos.indexOf(inscrito);
      if (indice !== -1) {
        inscritos.splice(indice, 1);
      }
      elementoMensagem.textContent = `A inscrição de ${inscrito.nome} foi removida.`;
      desenharInscritos();
    });

    item.appendChild(texto);
    item.appendChild(botaoRemover);
    listaInscritos.appendChild(item);
  }
}

function inscrever() {
  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const idade = Number(campoIdade.value);
  const percurso = campoPercurso.value;
  const telefone = campoTelefone.value;
  const preco = calcularPreco(percurso, idade);
  const dorsalAtual = proximoDorsal;

  inscritos.push({
    dorsal: dorsalAtual,
    nome: nome,
    email: email,
    idade: idade,
    percurso: percurso,
    telefone: telefone,
    preco: preco
  });

  proximoDorsal++;

  desenharInscritos();
  elementoMensagem.textContent = `Inscrição feita! ${nome} tem o dorsal ${dorsalAtual}.`;
  formInscricao.reset();
  atualizarPreco();
}

desenharInscritos();


