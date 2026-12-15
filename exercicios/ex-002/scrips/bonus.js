// ==========================================================================
// Desafio Bónus: Ano Bissexto
// ==========================================================================
let ano = prompt("Qual é o ano?");

let ehBissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
let totalDias = ehBissexto ? 366 : 365;

console.log("Ano:", ano);
console.log("Bissexto?", ehBissexto);
console.log("Dias:", totalDias);
