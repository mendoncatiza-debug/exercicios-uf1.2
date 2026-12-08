// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: ... Tiza Mendonça
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

const MAXIMO_PESSOAS = 10;
const LIMITE_COMENTARIOS = 200;

const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoData = document.querySelector("#data");
const campoTelefone = document.querySelector("#telefone");
const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro");
const campoTermos = document.querySelector("#termos");
const campoComentarios = document.querySelector("#comentarios");

const elementoTotal = document.querySelector("#total");
const elementoContador = document.querySelector("#contador");
const listaInscricoes = document.querySelector("#lista-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");
const elementoMensagem = document.querySelector("#mensagem");
const form = document.querySelector("form");

// 1. Funções de validação

function validarNome(valor) {
  if (String(valor ?? "").trim().length < 3) {
    return "Escrevam o nome completo (pelo menos 3 letras).";
  }
  return "";
}

function validarEmail(valor) {
  const email = String(valor ?? "").trim();
  if (email === "" || /\s/.test(email)) {
    return "Escrevam um e-mail válido, sem espaços.";
  }

  const arroba = email.indexOf("@");
  if (arroba < 1 || arroba !== email.lastIndexOf("@")) {
    return "O e-mail tem de ter um @ com pelo menos um carácter antes.";
  }

  const ponto = email.indexOf(".", arroba + 1);
  if (ponto <= arroba + 1 || ponto >= email.length - 1) {
    return "O e-mail tem de ter um ponto depois do @, com caracteres antes e depois do ponto.";
  }

  return "";
}

function validarTelefone(valor) {
  const tel = String(valor ?? "").trim();
  if (!/^\d{7}$/.test(tel)) {
    return "O telefone tem de ter exatamente 7 algarismos (ex.: 9912345).";
  }
  return "";
}

function validarData(valor) {
  const data = String(valor ?? "").trim();
  if (data === "") {
    return "Escolham uma data para o passeio.";
  }
  if (data < hojeEmTexto()) {
    return "A data não pode ser no passado.";
  }
  return "";
}

function validarAdultos(valor) {
  const texto = String(valor ?? "").trim();
  if (!/^\d+$/.test(texto)) {
    return "Indiquem um número inteiro de adultos entre 1 e 10.";
  }
  const num = Number(texto);
  if (num < 1 || num > 10) {
    return "O número de adultos tem de ser entre 1 e 10.";
  }
  return "";
}

function validarCriancas(valor, adultosValor) {
  const texto = String(valor ?? "").trim();
  if (!/^\d+$/.test(texto)) {
    return "Indiquem um número inteiro de crianças entre 0 e 10.";
  }
  const numCriancas = Number(texto);
  if (numCriancas < 0 || numCriancas > 10) {
    return "O número de crianças tem de ser entre 0 e 10.";
  }

  if (adultosValor !== undefined) {
    const textoAdultos = String(adultosValor ?? "").trim();
    if (/^\d+$/.test(textoAdultos)) {
      const total = Number(textoAdultos) + numCriancas;
      if (total > MAXIMO_PESSOAS) {
        return "O total de adultos e crianças não pode ultrapassar 10.";
      }
    }
  }

  return "";
}

function validarPontoDeEncontro(valor) {
  if (String(valor ?? "").trim() === "") {
    return "Escolham um ponto de encontro.";
  }
  return "";
}

function validarCondicoes(valor) {
  const marcada =
    valor === true ||
    String(valor).trim().toLowerCase() === "true" ||
    Boolean(valor && typeof valor === "object" && valor.checked);

  if (!marcada) {
    return "Têm de aceitar as condições para continuar.";
  }
  return "";
}

// Lista ordenada dos campos a validar (mesma ordem do formulário)
const camposValidades = [
  {
    campo: campoNome,
    erro: document.querySelector("#erro-nome"),
    validar: () => validarNome(campoNome ? campoNome.value : ""),
  },
  {
    campo: campoEmail,
    erro: document.querySelector("#erro-email"),
    validar: () => validarEmail(campoEmail ? campoEmail.value : ""),
  },
  {
    campo: campoTelefone,
    erro: document.querySelector("#erro-telefone"),
    validar: () => validarTelefone(campoTelefone ? campoTelefone.value : ""),
  },
  {
    campo: campoData,
    erro: document.querySelector("#erro-data"),
    validar: () => validarData(campoData ? campoData.value : ""),
  },
  {
    campo: campoAdultos,
    erro: document.querySelector("#erro-adultos"),
    validar: () => validarAdultos(campoAdultos ? campoAdultos.value : ""),
  },
  {
    campo: campoCriancas,
    erro: document.querySelector("#erro-criancas"),
    validar: () =>
      validarCriancas(
        campoCriancas ? campoCriancas.value : "",
        campoAdultos ? campoAdultos.value : "",
      ),
  },
  {
    campo: campoEncontro,
    erro: document.querySelector("#erro-encontro"),
    validar: () =>
      validarPontoDeEncontro(campoEncontro ? campoEncontro.value : ""),
  },
  {
    campo: campoTermos,
    erro: document.querySelector("#erro-termos"),
    validar: () => validarCondicoes(campoTermos ? campoTermos.checked : false),
  },
];

// 2. Mostrar os Erros de Forma Acessível

function atualizarErroCampo(item, mensagem) {
  if (!item.campo || !item.erro) return;

  if (mensagem !== "") {
    item.erro.textContent = mensagem;
    item.campo.setAttribute("aria-invalid", "true");
  } else {
    item.erro.textContent = "";
    item.campo.removeAttribute("aria-invalid");
  }
}

function validarTodosCampos() {
  let primeiroCampoErrado = null;

  for (const item of camposValidades) {
    const mensagem = item.validar();
    atualizarErroCampo(item, mensagem);

    if (mensagem !== "" && primeiroCampoErrado === null && item.campo) {
      primeiroCampoErrado = item.campo;
    }
  }

  if (primeiroCampoErrado !== null) {
    primeiroCampoErrado.focus();
    return false;
  }

  return true;
}

// 3. Validar ao sair, enquanto escreve, calcular #total e atualizar #contador

function calcularPrecoTotal(adultosNum, criancasNum) {
  const totalPessoas = adultosNum + criancasNum;
  let preco = adultosNum * 2500 + criancasNum * 1500;
  if (totalPessoas >= 5) {
    preco = preco * 0.9;
  }
  return Math.round(preco);
}

function atualizarTotal() {
  if (!elementoTotal) return;

  const textoAdultos = String(campoAdultos ? campoAdultos.value : "").trim();
  const textoCriancas = String(campoCriancas ? campoCriancas.value : "").trim();

  if (!/^\d+$/.test(textoAdultos) || !/^\d+$/.test(textoCriancas)) {
    elementoTotal.textContent = "—";
    return;
  }

  const adultosNum = Number(textoAdultos);
  const criancasNum = Number(textoCriancas);
  const totalPessoas = adultosNum + criancasNum;

  if (
    adultosNum < 1 ||
    adultosNum > 10 ||
    criancasNum < 0 ||
    criancasNum > 10 ||
    totalPessoas > MAXIMO_PESSOAS
  ) {
    elementoTotal.textContent = "—";
    return;
  }

  elementoTotal.textContent = String(
    calcularPrecoTotal(adultosNum, criancasNum),
  );
}

function atualizarContador() {
  if (!elementoContador) return;
  const qtd = campoComentarios ? campoComentarios.value.length : 0;
  elementoContador.textContent = `${qtd}/${LIMITE_COMENTARIOS} caracteres`;
}

for (const item of camposValidades) {
  if (!item.campo) continue;

  const ehSelecaoOuCaixa =
    item.campo.tagName === "SELECT" || item.campo.type === "checkbox";
  const eventoSaida = ehSelecaoOuCaixa ? "change" : "blur";

  item.campo.addEventListener(eventoSaida, () => {
    atualizarErroCampo(item, item.validar());
  });

  if (!ehSelecaoOuCaixa) {
    item.campo.addEventListener("input", () => {
      if (item.campo.getAttribute("aria-invalid") === "true") {
        atualizarErroCampo(item, item.validar());
      }
    });
  }
}

if (campoAdultos) {
  campoAdultos.addEventListener("input", atualizarTotal);
  campoAdultos.addEventListener("change", atualizarTotal);
}

if (campoCriancas) {
  campoCriancas.addEventListener("input", atualizarTotal);
  campoCriancas.addEventListener("change", atualizarTotal);
}

if (campoComentarios) {
  campoComentarios.addEventListener("input", atualizarContador);
}

atualizarTotal();
atualizarContador();

// 4. Guardar e mostrar as inscrições

const inscricoes = [];

function atualizarSemInscricoes() {
  if (!semInscricoes) return;
  const vazia = inscricoes.length === 0;
  semInscricoes.hidden = !vazia;
  semInscricoes.style.display = vazia ? "" : "none";
}

function removerInscricao(indice) {
  inscricoes.splice(indice, 1);
  renderizarLista();
}

function renderizarLista() {
  if (!listaInscricoes) return;

  listaInscricoes.textContent = "";

  inscricoes.forEach((item, indice) => {
    const totalPessoas = item.adultos + item.criancas;
    const li = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `${item.nome} — ${totalPessoas} pessoas — ${item.data} — ${item.pontoDeEncontro} — ${item.total} escudos`;

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.textContent = "Remover";
    botaoRemover.addEventListener("click", () => {
      removerInscricao(indice);
    });

    li.appendChild(texto);
    li.appendChild(document.createTextNode(" "));
    li.appendChild(botaoRemover);
    listaInscricoes.appendChild(li);
  });

  atualizarSemInscricoes();
}

atualizarSemInscricoes();

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validarTodosCampos()) {
      return;
    }

    const nome = String(campoNome ? campoNome.value : "").trim();
    const email = String(campoEmail ? campoEmail.value : "").trim();
    const telefone = String(campoTelefone ? campoTelefone.value : "").trim();
    const data = String(campoData ? campoData.value : "").trim();
    const adultos = Number(
      String(campoAdultos ? campoAdultos.value : "0").trim(),
    );
    const criancas = Number(
      String(campoCriancas ? campoCriancas.value : "0").trim(),
    );
    const pontoDeEncontro = String(
      campoEncontro ? campoEncontro.value : "",
    ).trim();
    const comentarios = String(
      campoComentarios ? campoComentarios.value : "",
    ).trim();
    const total = calcularPrecoTotal(adultos, criancas);

    inscricoes.push({
      nome,
      email,
      telefone,
      data,
      adultos,
      criancas,
      pontoDeEncontro,
      comentarios,
      total,
    });

    renderizarLista();

    if (elementoMensagem) {
      elementoMensagem.textContent = `Obrigado, ${nome}! A inscrição foi registada.`;
    }

    form.reset();
    atualizarTotal();
    atualizarContador();
  });
}
