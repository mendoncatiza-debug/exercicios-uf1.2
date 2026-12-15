// ==========================================================================
// A Lista de Convidados
// ==========================================================================

// Os convidados que já confirmaram (não mudem esta linha)
const convidados= ["Keila", "Djon", "Mariana", "Edson", "Lina", "Dulce"];

// Escrevam o vosso código por baixo desta linha

//  lista com numero de cada convidado
function mostrarConvidados() {
  for (let i = 0; i < convidados.length; i++) {
    console.log(`${i + 1}. ${convidados[i]}`);
  }
  console.log(`Total: ${convidados.length} convidados`);
}



function formatarNome(texto) {
  const nome = texto.trim().toLowerCase();
  return nome.slice(0, 1).toUpperCase() + nome.slice(1);
}


function convidar(nome) {
  nome = formatarNome(nome);
  if (nome === "") {
    console.log("Escrevam um nome.");
  } else if (convidados.includes(nome)) {
    console.log(`${nome} já está na lista.`);
  } else {
    convidados.push(nome);
    console.log(`${nome} foi convidado(a).`);
  }
}


function desconvidar(nome) {
  nome = formatarNome(nome);
  const posicao = convidados.indexOf(nome);
  if (posicao === -1) {
    console.log(`${nome} não está na lista.`);
  } else {
    convidados.splice(posicao, 1);
    console.log(`${nome} saiu da lista.`);
  }
}


function comecamPor(letra) {
  return convidados.filter((nome) => nome.toLowerCase().startsWith(letra.toLowerCase()));
}


mostrarConvidados();
convidar("  ana ");
convidar("djon");
convidar("   ");
desconvidar("EDSON");
desconvidar("Rui");
mostrarConvidados();
console.log(`Começam por D: ${comecamPor("d").join(", ")}`);
console.log(`Começam por Z: ${comecamPor("z").length}`);


