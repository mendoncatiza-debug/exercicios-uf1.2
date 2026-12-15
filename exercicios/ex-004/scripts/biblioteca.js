// ==========================================================================
// A Biblioteca da Escola
// ==========================================================================

// Os livros da biblioteca (não mudem estes dados)
const livros = [
  {
    titulo: "O Mar de Santo Antão",
    autor: "Lúcia Fortes",
    ano: 1998,
    paginas: 212,
    disponivel: true,
  },
  {
    titulo: "Contos da Ribeira Grande",
    autor: "Lúcia Fortes",
    ano: 2005,
    paginas: 148,
    disponivel: false,
  },
  {
    titulo: "A Morna do Pescador",
    autor: "Manuel Semedo",
    ano: 1987,
    paginas: 96,
    disponivel: true,
  },
  {
    titulo: "Chuva no Fogo",
    autor: "Inês Varela",
    ano: 2012,
    paginas: 310,
    disponivel: true,
  },
  {
    titulo: "O Último Barco para o Maio",
    autor: "Manuel Semedo",
    ano: 1979,
    paginas: 254,
    disponivel: false,
  },
  {
    titulo: "Histórias da Praia",
    autor: "Inês Varela",
    ano: 2020,
    paginas: 180,
    disponivel: true,
  },
];

// Escrevam o vosso código por baixo desta linha
// 1. Mostrar uma linha por livro com for...of
function mostrarLivros() {
  for (const livro of livros) {
    const estado = livro.disponivel ? "disponível" : "emprestado";
    console.log(`${livro.titulo}, de ${livro.autor} (${livro.ano}): ${estado}`);
  }
}

// 2. Contar disponíveis e somar total de páginas
function contarDisponiveis() {
  let total = 0;
  for (const livro of livros) {
    if (livro.disponivel) {
      total++;
    }
  }
  return total;
}

function totalPaginas() {
  let soma = 0;
  for (const livro of livros) {
    soma += livro.paginas;
  }
  return soma;
}

// 3. Procurar livro pelo título com find
function procurarLivro(titulo) {
  return livros.find((livro) => livro.titulo === titulo);
}

// 4. Emprestar e devolver livro
function emprestar(titulo) {
  const livro = procurarLivro(titulo);

  if (!livro) {
    console.log(`O livro "${titulo}" não existe.`);
    return;
  }

  if (!livro.disponivel) {
    console.log(`"${livro.titulo}" já está emprestado.`);
    return;
  }

  livro.disponivel = false;
  console.log(`Emprestaram "${livro.titulo}".`);
}

function devolver(titulo) {
  const livro = procurarLivro(titulo);

  if (!livro) {
    console.log(`O livro "${titulo}" não existe.`);
    return;
  }

  if (livro.disponivel) {
    console.log(`"${livro.titulo}" já estava na biblioteca.`);
    return;
  }

  livro.disponivel = true;
  console.log(`Devolveram "${livro.titulo}".`);
}

// 5. Filtrar por autor, extrair títulos com map e juntar com join
function livrosDe(autor) {
  return livros
    .filter((livro) => livro.autor === autor)
    .map((livro) => livro.titulo)
    .join(", ");

}

// 6. Quantidade de livros antes de 2000 com filter
const livrosAntesDe2000 = livros.filter((livro) => livro.ano < 2000);
console.log(`Livros de antes de 2000: ${livrosAntesDe2000.length}`);

mostrarLivros();
console.log("Disponíveis:", contarDisponiveis());
console.log("Total de páginas:", totalPaginas());
console.log("Procurar:", procurarLivro("Chuva no Fogo"));

emprestar("O Diário de Pedra");      // O livro "O Diário de Pedra" não existe.
emprestar("Chuva no Fogo");           // "Chuva no Fogo" já está emprestado.
devolver("A Morna do Pescador");      // "A Morna do Pescador" já estava na biblioteca.
devolver("Contos da Ribeira Grande"); // Devolveram "Contos da Ribeira Grande".

console.log("Livros de Lúcia Fortes:", livrosDe("Lúcia Fortes"));
