const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMOS_OBSERVACOES = 150;

const reservas = [];

const formulario = document.querySelector("#reserva-form");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceite = document.querySelector("#aceito");
const campoHora = document.querySelector("#hora");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");

function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "O nome deve ter pelo menos 3 caracteres.";
  }
  return "";
}

function validarTelefone(telefone) {
  const limpo = telefone.trim();
  if (limpo.length !== 7) {
    return "Telefone inválido! O Nº de telefone deve conter 7 dígitos.";
  }
  return "";
}

function validarEmail(emailInserido) {
  const email = emailInserido.trim().toLowerCase();
  if (email === "") {
    return "";
  }
  const arroba = email.indexOf("@");
  const pontoDepois = email.indexOf(".", arroba + 1);

  if (arroba < 1 || pontoDepois === -1 || pontoDepois === email.length - 1 || email.includes(" ")) {
    return "Insira um e-mail válido. Ex.: exemplo@exemplo.com";
  }
  return "";
}

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

function validarData(data) {
  if (data === "") {
    return "Escolha uma data.";
  }
  if (data < hojeEmTexto()) {
    return "A não ser que tenhas uma máquina do tempo, escolhe uma data a partir de hoje!";
  }
  return "";
}

function validarHora(hora) {
  if (hora === "") {
    return "Escolham a hora.";
  }
  return "";
}

function numeroDePessoasValido(valor) {
  const numero = Number(valor);
  if (Number.isNaN(numero) || numero < 1 || numero > MAXIMO_PESSOAS) {
    return `O número de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}.`;
  }
  return "";
}

function observacoesValidas(observacoes) {
  if (observacoes.length > MAXIMOS_OBSERVACOES) {
    return `As observações excedem o limite de ${MAXIMOS_OBSERVACOES} caracteres.`;
  }
  return "";
}

function validarAceite() {
  if (!campoAceite || !campoAceite.checked) {
    return "Para enviar esta reserva, deve aceitar os termos!";
  }
  return "";
}

function erroDoCampo(campo) {
  if (!campo) return "";

  switch (campo.id) {
    case "nome":
      return validarNome(campo.value);
    case "telefone":
      return validarTelefone(campo.value);
    case "email":
      return validarEmail(campo.value);
    case "data":
      return validarData(campo.value);
    case "hora":
      return validarHora(campo.value);
    case "pessoas":
      return numeroDePessoasValido(campo.value);
    case "observacoes":
      return observacoesValidas(campo.value);
    case "aceito":
      return validarAceite();
    default:
      return "";
  }
}

function validarCampo(campo) {
  if (!campo) return true;

  const erro = erroDoCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

  if (paragrafoErro) {
    paragrafoErro.textContent = erro;
  }

  if (erro === "") {
    campo.removeAttribute("aria-invalid");
    return true;
  }

  campo.setAttribute("aria-invalid", "true");
  return false;
}

const camposValidados = [
  campoNome,
  campoTelefone,
  campoData,
  campoHora,
  campoNumeroPessoas,
  campoEmail,
  campoObservacoes,
  campoAceite,
];

function validarFormulario() {
  let primeiroErrado = null;

  for (const campo of camposValidados) {
    if (!validarCampo(campo)) {
      primeiroErrado = campo;
      break;
    }
  }

  if (primeiroErrado) {
    primeiroErrado.focus();
    return false;
  }

  return true;
}

function calcularSinal(numeroPessoas) {
  const qtd = Number(numeroPessoas);
  if (!Number.isNaN(qtd) && qtd >= PESSOAS_COM_SINAL) {
    return qtd * SINAL_POR_PESSOA;
  }
  return 0;
}

function atualizarSinal() {
  if (!textoSinal || !campoNumeroPessoas) return;

  if (numeroDePessoasValido(campoNumeroPessoas.value) !== "") {
    textoSinal.textContent = "-";
    return;
  }
  textoSinal.textContent = calcularSinal(campoNumeroPessoas.value);
}

if (campoNumeroPessoas) {
  campoNumeroPessoas.addEventListener("input", atualizarSinal);
}

function formatarData(data) {
  if (!data || data.length < 10) return data;
  return `${data.slice(8, 10)}/${data.slice(5, 7)}/${data.slice(0, 4)}`;
}

function criarItemReserva(reserva) {
  const item = document.createElement("li");
  const palavraPessoa = reserva.numeroPessoas === 1 ? "pessoa" : "pessoas";

  const texto = document.createElement("span");
  texto.className = "reserva-texto";
  texto.textContent = `${formatarData(reserva.data)} - ${reserva.hora}: ${reserva.nome} (${reserva.numeroPessoas} ${palavraPessoa})`;
  item.append(texto);

  if (reserva.observacoes !== "") {
    const notas = document.createElement("small");
    notas.textContent = reserva.observacoes;
    item.appendChild(notas);
  }

  return item;
}

function desenharReservas() {
  if (!listaReservas) return;

  listaReservas.innerHTML = "";
  for (const reserva of reservas) {
    listaReservas.append(criarItemReserva(reserva));
  }

  if (semReservas) {
    semReservas.hidden = reservas.length > 0;
  }
}

function limparFormulario() {
  if (formulario) {
    formulario.reset();
  }
  atualizarSinal();
}

function guardarReserva() {
  const numPessoas = Number(campoNumeroPessoas.value);
  const reserva = {
    nome: campoNome.value.trim(),
    telefone: campoTelefone.value.trim(),
    data: campoData.value,
    hora: campoHora.value,
    numeroPessoas: numPessoas,
    email: campoEmail.value.trim(),
    observacoes: campoObservacoes.value.trim(),
    sinal: calcularSinal(numPessoas),
  };

  reservas.push(reserva);
  desenharReservas();
  limparFormulario();
}

if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    guardarReserva();
    console.log("Formulário enviado com sucesso!");
    console.log(`Nome: ${campoNome.value}`);
  });
}