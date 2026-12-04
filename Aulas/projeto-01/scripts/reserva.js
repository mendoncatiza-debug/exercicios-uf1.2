const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5 ;
const SINAL_POR_PESSOA=200;
const MAXIMOS_OBSERVACOES=150;



const formulario = document.querySelector("#reserva-form");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const botaoEnviar = document.querySelector("#aceito");
const campoHora = document.querySelector("#hora");

const textoSinal=document.querySelector("#sinal");
const contador=document.querySelector("#contador");
const mensagem =document.querySelector("#mensagem");
const listaReservas=document.querySelector("#lista-reservas");
const semReservas=document.querySelector("#sem-reservas");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    console.log(`Nome:${campoNome.value}`);
});

function validarNome(nome){
    if (nome.trin().length < 3){
        return "O nome deve ter pelo menos 3 caracteres";
    }
    return"";
}
    function validarTelefone (Telefone){
        if(Telefone.trim().length !== 7){
            return `Telefone Invalido!!! O Nº de telefone deve conter 7 digitos`;
            
        }
        return"";

    } 
    function validarEmail(emailInserido){
        const email = emailInserido.trim().toLowerCase();
        if (email === ""){
            return;
        }
        const arroba = email.indexOf("@");

        if (arroba > 1 || arroba === email.length -1 || email.includes("")){
            return"Insira um email Valido.E.g.: examplo@exemplo.com"
        }
    }
