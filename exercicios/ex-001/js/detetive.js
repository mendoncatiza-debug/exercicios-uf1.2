// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";
let nomeProduto = "Arroz";// Erro 1:=========================
//Erro 1:nao pode ter espaco no nome de uma variavel

let precoQuilo = 150;
let doisquilos = precoQuilo * 2; // Erro 2:===========================
//Erro 2: nao pode haver numero no nome de uma variavel


console.log(`${nomeLoja}: ${nomeProduto} a ${precoQuilo} escudos o quilo.`);

let stock = 40;// Erro 3:====================
//Erro 3:Atribuição a uma variável constante.
stock = stock - 5;
console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = 3;// Erro4: de tipo (era string "3")
let total = precoQuilo * quantidade;//Erro 5: operador incorreto(+)
console.log(`3 quilos custam ${total} escudos.`);

let emPromocao = false;//Erro 6:mostrava "string" em vez de "boolean"
console.log(typeof emPromocao);
