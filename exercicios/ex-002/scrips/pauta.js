// ==========================================================================
// A Pauta da Turma
// ==========================================================================

/*10 + 3 * 2 = 16
(10 + 3) * 2 = 26
17 % 3= 2
20 % 2= 0
2 ** 4= 16
"7" + 3= "73"
"7" * 3= 21
5 > 3 && 2 > 4= false
5 > 3 || 2 > 4= true
!(5 > 3)= false 
"5" == 5= true
"5" === 5= false 
parseInt("12 anos")= 12 
Number("12 anos")= NaN
*/

let nomeFormado = prompt("Digite seu nome!");
let notaFinal = prompt("Digite sua nota final!");
notaFinal = parseFloat(notaFinal);

if (Number.isNaN(notaFinal) || notaFinal < 0 || notaFinal > 20) {
  console.log("A nota tem de ser um número de 0 a 20.");
} else {
  let classificacao;

  if (notaFinal < 10) {
    classificacao = "Não aprovado";
  } else if (notaFinal < 14) {
    classificacao = "Suficiente";
  } else if (notaFinal < 16) {
    classificacao = "Bom";
  } else if (notaFinal < 18) {
    classificacao = "Muito bom";
  } else {
    classificacao = "Excelente";
  }

  let aprovado = notaFinal >= 10;
  let faltaPara20 = Number((20 - notaFinal).toFixed(2));
  let ehPar = notaFinal % 2 === 0;

  console.log(`O nome do Formando e:${nomeFormado}`);
  console.log(`Nota: ${notaFinal}`);
  console.log(`Classificação: ${classificacao}`);
  console.log(`Aprovado: ${aprovado}`);
  console.log(`Faltaram para os 20: ${faltaPara20}`);
  console.log(`É número par: ${ehPar}`);
}