# Avaliação Intermédia (Individual): Inscrição no Passeio à Cidade Velha

**UF1.2 — Programação Frontend e Interatividade Web · Aula 8 · Duração: 3 horas e 30 minutos · Individual**

O Passeio à Cidade Velha (uma empresa inventada) leva grupos da Praia à Cidade Velha, num passeio de um dia. A página de inscrição já está feita em HTML e CSS, mas o formulário ainda não faz nada. Vão escrever o JavaScript que o torna útil: valida os dados, mostra os erros de forma acessível, calcula o preço enquanto escrevem e guarda as inscrições numa lista.

Vão usar tudo o que aprenderam nas aulas 1 a 7: variáveis, condições, ciclos, funções, arrays e objetos, o DOM, os eventos e a validação de formulários.

Os ficheiros de que precisam estão na pasta [`avaliacao-intermedia/`](./avaliacao-intermedia/): `index.html`, `css/estilo.css` e `js/script.js`.

## Regras

1. O trabalho é **individual**. Podem consultar os vossos guias, as vossas fichas e o MDN. Não podem falar com colegas nem usar ferramentas de inteligência artificial.
2. Escrevem **só JavaScript**, no `js/script.js`. O HTML e o CSS já estão prontos:
   - **não mudem os `id`** do HTML nem tirem o `novalidate` do formulário (a correção usa esses `id`);
   - podem acrescentar classes ou mudar o CSS, mas não é avaliado.
3. Escrevam o vosso nome no comentário do início do `script.js`.
4. Façam commits ao longo do trabalho (**pelo menos três**), com mensagens claras.
5. **Entrega:** à hora indicada pelo formador, o último commit tem de estar no GitHub.
6. **No fim, cada um explica ao formador, em 2 minutos, uma função do seu código**, escolhida pelo formador. Quem não souber explicar o próprio código pode perder até 4 valores.

## Preparar o Projeto (10 minutos)

1. Copiem a pasta `avaliacao-intermedia` para dentro da vossa pasta `uf1.2-javascript`.
2. Abram o `index.html` com o Live Server e a Console. A página aparece, mas o botão "Inscrever" ainda não faz nada.
3. Façam o primeiro commit: `git add .`, `git commit -m "Avaliação intermédia: ficheiros de partida"` e `git push`.

## O Que Têm de Fazer

### 1. Validar ao Enviar

Quando carregam em "Inscrever", o formulário **não pode ser enviado** (`preventDefault`). Em vez disso, o vosso código verifica todos os campos com estas regras:

1. **Nome:** pelo menos 3 caracteres, sem contar os espaços do início e do fim (`trim`).
2. **E-mail:** não pode estar vazio nem ter espaços; tem de ter um `@` com pelo menos um carácter antes, e um ponto depois do `@`, com pelo menos um carácter entre o `@` e o ponto e pelo menos um carácter depois do ponto. Exemplos certos: `ana@exemplo.cv`. Errados: `ana`, `ana@`, `ana@exemplo`, `@exemplo.cv`.
3. **Telefone:** exatamente 7 algarismos, e só algarismos (`9912345`).
4. **Data:** não pode estar vazia nem ser no passado. Usem a função `hojeEmTexto()`, que já está no `script.js`.
5. **Adultos:** um número inteiro de 1 a 10.
6. **Crianças:** um número inteiro de 0 a 10, e **adultos mais crianças** não pode passar de 10.
7. **Ponto de encontro:** tem de estar escolhido (o valor não pode ser `""`).
8. **Condições:** a caixa tem de estar marcada.
9. Os **comentários** são opcionais (o HTML já limita a 200 caracteres).

Escrevam **uma função por regra**, que recebe o valor e **devolve a mensagem de erro**, ou `""` se o valor estiver certo. Por exemplo:

```js
function validarNome(valor) {
  if (valor.trim().length < 3) {
    return "Escrevam o nome completo (pelo menos 3 letras).";
  }
  return "";
}
```

### 2. Mostrar os Erros de Forma Acessível

Cada campo tem, por baixo, um parágrafo vazio para o erro, com o `id` `erro-` seguido do `id` do campo (`#erro-nome`, `#erro-email`, ..., `#erro-termos`). O campo já está ligado a esse parágrafo pelo `aria-describedby`, para o leitor de ecrã ler o erro.

1. Num campo **errado**: escrevam a mensagem no parágrafo do erro e ponham `aria-invalid="true"` no campo (o CSS pinta-o de vermelho).
2. Num campo **certo**: apaguem a mensagem e tirem o `aria-invalid`.
3. Se houver erros, **o foco vai para o primeiro campo errado** (pela ordem do formulário), com `focus()`.

### 3. Validar Enquanto Escrevem, o Preço e o Contador

1. **Ao sair de um campo** (evento `blur`), validem esse campo e mostrem o erro, sem ser preciso enviar.
2. **Enquanto escrevem** (evento `input`) num campo que já tem erro, validem-no outra vez: o erro desaparece assim que o valor ficar certo.
3. **O preço** atualiza-se sempre que mudam os adultos ou as crianças, no `#total`:
   - adulto: 2500 escudos; criança: 1500 escudos;
   - com 5 ou mais pessoas no total, há 10% de desconto no total;
   - exemplos: 2 adultos e 1 criança dá 6500; 3 adultos e 2 crianças dá 9450;
   - se os números não forem válidos, mostrem `—` (nunca `NaN`).
4. **O contador** do `#contador` mostra quantos caracteres têm os comentários, enquanto escrevem: `12/200 caracteres`.

### 4. Guardar e Mostrar as Inscrições

Quando todos os campos estão certos:

1. Criem um **objeto** com os dados da inscrição (nome, e-mail, telefone, data, adultos, crianças, ponto de encontro, comentários e total) e acrescentem-no a um **array** de inscrições.
2. Mostrem a lista no `#lista-inscricoes`, criada com `document.createElement`: um `<li>` por inscrição, com o nome, o número de pessoas, a data, o ponto de encontro e o total, e um botão **Remover**.
3. O botão **Remover** tira essa inscrição do array e da lista.
4. O parágrafo `#sem-inscricoes` ("Ainda não há inscrições.") só aparece quando a lista está vazia.
5. Mostrem uma mensagem de sucesso no `#mensagem` (por exemplo, "Obrigado, Ana! A inscrição foi registada.").
6. Limpem o formulário (`reset()`) e ponham o preço e o contador de acordo com o formulário limpo.

> **Atenção:** mostrem os textos escritos pelo utilizador com `textContent`, e não com `innerHTML`. Com `innerHTML`, alguém pode escrever código HTML no nome e ele é executado na página.

### 5. Verificar e Entregar

1. Testem cada regra com valores certos e errados, e com o teclado (sem rato).
2. Confirmem que a Console não tem linhas vermelhas.
3. Formatem o código (o Prettier, ao guardar), façam o último commit e o `git push`.

## Organização Sugerida do `script.js`

1. Constantes (preços, máximos) e os elementos da página (`querySelector`).
2. As funções de validação, uma por regra.
3. Uma função que valida um campo e mostra ou apaga o erro.
4. As funções do preço e do contador.
5. A função que desenha a lista de inscrições.
6. Os eventos (`submit`, `blur`, `input`, `click`).

## Critérios de Avaliação (20 valores)

1. **Validação ao enviar (6 valores):** o formulário não é enviado; as nove regras funcionam com valores certos e errados; uma função por regra, que devolve a mensagem.
2. **Erros acessíveis (4 valores):** mensagem no parágrafo certo; `aria-invalid` posto e tirado; foco no primeiro campo errado; os erros desaparecem quando o valor fica certo.
3. **Enquanto escrevem (3 valores):** validação no `blur` e no `input`; preço certo, com desconto, sem `NaN`; contador de caracteres.
4. **Lista de inscrições (3 valores):** objeto num array; lista feita com `createElement`; botão Remover; frase "Ainda não há inscrições"; mensagem de sucesso e formulário limpo.
5. **Qualidade do código (2 valores):** `const` e `let` (nunca `var`); nomes claros; código organizado e comentado; funções em vez de código repetido; `textContent` para os textos do utilizador; Console sem erros.
6. **Git e entrega (2 valores):** pelo menos três commits com mensagens claras; entregue a horas; o nome no `script.js`; os `id` do HTML sem mudanças.

Boa sorte! Comecem pela validação ao enviar com dois ou três campos, testem, e só depois acrescentem os outros.
