const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMOS_OBSERVACOES = 150;

const reservas=[];

const formulario = document.querySelector("#reserva-form");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const botaoEnviar = document.querySelector("#aceito");
const campoHora = document.querySelector("#hora");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!validarFormulario()){
    return;
  }

  guardarReserva();
  console.log("Formulario enviado com sucesso!")
  console.log(`Nome:${campoNome.value}`);
});

function validarNome(nome) {
  if (nome.trin().length < 3) {
    return "O nome deve ter pelo menos 3 caracteres";
  }
  return "";
}
function validarTelefone(Telefone) {
  if (Telefone.trim().length !== 7) {
    return `Telefone Invalido!!! O Nº de telefone deve conter 7 digitos`;
  }
  return "";
}
function validarEmail(emailInserido) {
  const email = emailInserido.trim().toLowerCase();
  if (email === "") {
    return;
  }
  const arroba = email.indexOf("@");

  if (arroba > 1 || arroba === email.length - 1 || email.includes("")) {
    return "Insira um email Valido.E.g.: examplo@exemplo.com";
  }
}

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

function validarData(data) {
  if (data == "") {
    return "";
  }
  if (data < hojeEmTexto()) {
    return `A nao ser que tenhas uma maquina do tempo,
            escolha uma data apartir do dia de hoje!`;
  }
  return "";
}
function validarHora(hora) {
  if (hora == "") {
    return "Escolham a hora";
  }
  return "";
}
function numeroDePessoasValido(numer) {
  if (numero < 1 || numero > MAXIMO_PESSOAS|| Number.isNaN(numero)) {
    return `O numero de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}`;
  }
  return "";
}
function ObservacoesValidas(Observacoes) {
  if (Observacoes.length > MAXIMO_PESSOAS) {
    return `As observacoes exercem o limite de ${MAXIMOS_OBSERVACOES} caracteres`;
  }
  return "";
}
function validarAceite() {
  if (!campoAceite.checked) {
    return `Para enviar esta reserva,deve aceitar os termos!!!`;
  }
  return "";
}
function erroDoCampo(campo) {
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
      return ObservacoesValidas(campo.value);
    case "aceito":
      return validarAceite();
    default:
      return "";
  }
}

function validarCampo(campo){
    const erro = erroDoCampo(campo)
    const paragrafoErro= document.querySelector(`#erro-${campo.id}`);

    paragrafoErro.textContent=erro;
    if (erro===""){
        campo.removeAttribute("area-invalid");
        return true;
    }
        campo.removeAttribute("area-invalid,true");
        return false;
    
}
const camposValidados=[
    campoNome,
    campoTelefone,
    campoData,
    campoHora,
    campoNumeroPessoas,
    campoEmail,
    campoObservacoes,
    campoTelefone,
    campoAceito,
];
function validarFormolario(){
    let primeiroErrado=null;
    for(const campo of camposValidados){
        if (!validarCampo(campo)){
            primeiroErrado=campo;
            break
        }
    }
    if (primeiroErrado){
        primeiroErrado.focus();
        return false;
    }
    return true;
}
formulario.addEventListener("submit",(evento)=>{
    evento.preventDefault();

    if(!validarFormulario()){
        return;
    }
    console.log("Formulario enviado com sucesso!");
});

function calcularSinal(numeroPessoas){
  if (Number(numeroPessoas)>=PESSOAS_COM_SINAL){
    const sinal = Number(numeroPessoas) * SINAL_POR_PESSOA;
    return sinal;
  }
  return 0;
}
function atualizarSinal(){
  if (numeroDePessoasValido(campoNumeroPessoas.value)!==""){
    textoSinal.textContent("-");
    return;
  }
  textoSinal.textContent=calcularSinal(campoNumeroPessoas.value);
}
campoNumeroPessoas.addEventListener("input",atualizarSinal)

function guardarReserva(){
  const numPessoas=Number(campoNumeroPessoas.value);
  const reserva={
    nome:campoNome.value.trim(),
    telefone:campoTelefone.value.trim(),
    data:campoData.value,
    hora:campoHora.value,
    NumeroPessoas:numPessoas,
    email:campoEmail.value.trim(),
    Observacoes:campoObservacoes.value.trim(),
    sinal:calcularSinal(numPessoas)

  }
  reservas.push(reserva);
  LimparFormulario();
}
function LimparFormulario{
  formulario.reset()
  atualizarSinal()
}