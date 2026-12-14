const DESCONTO_CARTAO = 5;
//async ...await

async function carregarDados() {
  //fazer pedido e esperar por uma resposta e so enato utilizar os dados
  const dados=await fetch("./dados/menu.json").then(async(resposta)=>{
    if (resposta.ok && resposta.status === 200){
      return await resposta.json();

    }else{
      console.log("Ocorreu um erro ao tentar carregar o menu!");
    }
  });
  return dados;
  
  
}
const resultado =carregarDados();
let menu = [];
resultado.then((res) => {
  console.log({res});
  menu= res.menu;
  desenharMenu();
});                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            

function procurarProduto(menu, codigo) {
  // funcao find procura na array um elemento que satisfaça a condição
  return menu.find((item) => item.codigo === Number(codigo));
}
function textoMenu() {
  // funcao map do array serve para percorer o array inteiro
  const opcoes = menu.map((item) => `${item.codigo}${item.nome}${item.preco}`);
  return `Escolha um produto digitando o codigo :\n${opcoes.join("\n")}
    ou digite 0 para terminar o pedido`;
}
function pedirQuantidade(produto) {
  let quantidade = 0;
  do {
    const resposta = prompt(`Insira Quantidade do ${produto.nome}:`);
    if (resposta == 0 || resposta === null) {
      return 0;
    }
    quantidade = Number(resposta);
  } while (isNaN(quantidade) || quantidade < 1);
  return quantidade;
}
function acrescentarAoPedido(pedido, produto, quantidade) {
  const itemPedido = pedido.find((item) => item.codigo === produto.codigo);
  if (!itemPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    itemPedido.quantidade += quantidade;
    // Atualizar a lista de pedidos
    //splice substitui um ou mais elementos de um array
    //indexOf procura o indice (posição) do elemento dentro de uma array
    pedido.splice(pedido.index(itemPedido), 1, itemPedido);
  }
}
function calcularTotal(pedido) {
  let total = 0;
  for (let i = 0; i < pedido.length; i++) {
    total += pedido[i].preco * pedido[i].quantidade;
  }
  return total;
}
function mostrarTalao(pedido, desconto) {
  console.log("===Café Morabeza====");

  for (const itemPedido of pedido) {
    console.log(`${itemPedido.nome} \n\t 
            ${itemPedido.quantidade} x ${itemPedido.preco}
            \t\t${itemPedido.preco * itemPedido.quantidade}ECV`);
  }
  let subtotal = calcularTotal(pedido);
  console.log(`Subtotal:${subtotal}ECV`);
  if (desconto > 0) {
    const totalAPagar = (subtotal -= subtotal * (desconto / 100));
    console.log(`Desconto:${desconto}`);
    console.log(`Total a pagar:${totalAPagar}ECV`);
  }
}
const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");
const semPedido = document.querySelector("#sem-pedido");
const aviso = document.querySelector("#aviso");
const botaoLimpar = document.querySelector("#limpar");
const pesquisa = document.querySelector("#pesquisa");

const CAMPOS_DE_ESCREVER =[
  "INPUT",
  "TEXTEREA",
  "SELECT",
];

pesquisa.addEventListener("input",desenharMenu);

const pedido = [];
let codigo = prompt(textoMenu());
while (codigo != "0" && codigo != null) {
  const produto = procurarProduto(menu, Number(codigo));

  if (!produto) {
    console.log(
      `O produto como o codigo ${codigo} nao existe! Insira um novo codigo valido!!`,
    );
  } else {
    const quantidade = pedirQuantidade(produto);
    if (quantidade > 0) {
      acrescentarAoPedido(pedido, produto, quantidade);
    }
  }
  codigo = prompt(textoMenu());
}
if (pedido.length === 0) {
  console.log("Nenhum pedido registrado!Nada a pagar.");
} else {
  let cartao = Number(
    prompt(
      `Deseja aplicar desconto do cartao? \n 1-Sim \n 2-Nao\n Insira o codigo:`,
    ),
  );

  if (!isNaN(cartao) && cartao === 1) {
    mostrarTalao(pedido, DESCONTO_CARTAO);
  } else {
    mostrarTalao(pedido, 0);
  }
}

function criarItemMenu(produto) {
  const ajuda = document.querySelector("#ajuda");
  const itemMenu = document.createElement("li");
  const TEXTO_AJUDA = ajuda.textContent.trim();
  itemMenu.className = "produto";
  const nome = document.createElement("span");
  nome.textContent = `${produto.codigo}  ${produto.nome} `;
  const preco = document.createElement("span");
  preco.className = "preco";
  preco.textContent = `${produto.preco} ECV`;

  itemMenu.append(nome, preco);
  if (!produto.disponivel) {
    itemMenu.classList.add("esgotado");

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = "Esgotado";
    itemMenu.append(etiqueta);
  }
  const botaoPedir = document.createElement("button");
  botaoPedir.type = "button";
  botaoPedir.textContent = "Pedir";
  botaoPedir.className = "botao";
  botaoPedir.addEventListener("click", () => {
    pedir(produto.codigo, 1);
  });

  itemMenu.addEventListener("mouseenter", () => {
    itemMenu.classList.add("destaque");
    if (produto.disponivel) {
      ajuda.textContent = `Pressiona a tecla ${produto.codigo} para pedir o produto ${produto.nome}`;
    } else {
      ajuda.textContent = `O produto ${produto.nome} esta esgotado`;
    }
  });
  itemMenu.addEventListener("mouseleave", () => {
    itemMenu.classList.remove("destaque");
    ajuda.textContent = TEXTO_AJUDA;
  });

  itemMenu.append(botaoPedir);

  return itemMenu;
}
function desenharMenu() {
  const listaMenu = document.querySelector("#lista-menu");
  listaMenu.innerHTML = "";
  const textoPesquisa = pesquisa.value.trim().toLowerCase();
  const menuFiltrado = menu.filter((item) =>
    item.nome.toLocaleLowerCase().includes(textoPesquisa),
  );
  if (menuFiltrado.length === 0) {
    mostrarAviso("Nenhum produto corresponde ao texto pesquisado");
    return;
  }

  for (const item of menuFiltrado) {
    listaMenu.appendChild(criarItemMenu(item));
  }
}

desenharMenu();

botaoLimpar.addEventListener("click", LimparTalao);

function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = mensagem === "";
}
function desenharTalao() {
  listaTalao.innerHTML = "";
  semPedido.hidden = pedido.length > 0;
  botaoLimpar.disabled = pedido.length === 0;

  for (const itemPedido of pedido) {
    const itemTalao = document.createElement("li");
    itemTalao.textContent = `${itemPedido.quantidade}x
    ${itemPedido.nome}: ${itemPedido.quantidade * itemPedido.preco} ECV`;

    const menos = criarBotaoTalao(
      "-",
      "menos",
      itemPedido.codigo,
      " Diminuir quantidade do produto no pedido",
    );
    const mais = criarBotaoTalao(
      "+",
      "mais",
      itemPedido.codigo,
      "Aumentar quantidade do produto no pedido",
    );

    itemTalao.append(menos, mais);
    listaTalao.append(itemTalao);
  }
  textoTotal.textContent = calcularTotal(pedido);
}
listaTalao.addEventListener("click", (event) => {
  const acao = event.target.dataset.acao;
  const codigo = event.target.dataset.codigo;
  if (acao === "mais") {
    pedir(Number(codigo), 1);
  } else if (acao === "menos") {
    tirarUm(Number(codigo));
  }
});
function pedir(codigo, quantidade) {
  const produto = procurarProduto(menu, codigo);

  if (!produto) {
    mostrarAviso(`O produto com o codigo ${codigo} nao existe!`);
    return;
  }
  if (!produto.disponivel) {
    mostrarAviso(`O produto ${produto.nome} nao esta disponivel!`);
    return;
  }
  mostrarAviso("");
  const linhaPedido = pedido.find((item) => item.codigo === produto.codigo);
  if (!linhaPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    linhaPedido.quantidade += quantidade;
    pedido.splice(pedido.indexOf(linhaPedido), 1, linhaPedido);
  }
  desenharTalao();
}

function LimparTalao() {
  pedido.splice(0, pedido.length);
  mostrarAviso("");
  desenharTalao();
}
document.addEventListener("click", (event) => {
  console.log(event.target, event.type, event.clientX, event.clientY);
});

document.addEventListener("keydown", (event) => {
  if (CAMPOS_DE_ESCREVER.includes(event.target.tagName)){
    return;
  }
  
  switch (event.key) {
    case "1" || 1:
      pedir(1, 1);
      break;
    case "2" || 2:
      pedir(2, 1);
      break;
    case "3" || 3:
      pedir(3, 1);
      break;
    case "4" || 4:
      pedir(4, 1);
      break;
    case "Escape":
      LimparTalao();
      break;
    default:
      mostrarAviso("Utilize as teclas 1,2,3 ou 4 para fazer o pedido!");
      break;
  }
});

function criarBotaoTalao(simbolo, acao, codigo, descricao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = simbolo;
  botao.className = "botao botao-pequeno";
  botao.setAttribute("aria-label", descricao);
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;

  return botao;
}

function tirarUm(codigo) {
  const linhaPedido = pedido.find((item) => item.codigo === Number(codigo));
  if (!linhaPedido) {
    return;
  }
  if (linhaPedido.quantidade === 1) {
    return;
  }
  linhaPedido.quantidade -= 1;
  mostrarAviso("");
  desenharTalao();
}

pedir("2", 2);
pedir("1", 3);
pedir("4", 3);


 const dados = fetch("../dados/menu.json").then(
  (resposta)=>{
    if(resposta.ok){
      return resposta.json()
    }
  }
);
console.log({$dados});