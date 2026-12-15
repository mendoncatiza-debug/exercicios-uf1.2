O envio sem JavaScript: O que aconteceu no passo 2 da Missão 1, à página, ao endereço e ao que tinham escrito? O que mudou no passo 5, e porquê? Resposta:
 1
  No passo 2, a página recarregou, o endereço ganhou um ? no fim e o que estava escrito desapareceu. No passo 5, a página deixou de recarregar e manteve os dados porque o preventDefault() travou o envio padrão do formulário.

O value: O que deu document.querySelector("#idade").value + 1 na Missão 1? Porquê? E como é que se faz a conta certa? Resposta:
 2
Deu "151", porque .value devolve sempre texto (string) e o + juntou os textos em vez de somar. Para fazer a conta certa, converte-se primeiro com Number(): Number(document.querySelector("#idade").value) + 1.


Uma função por regra: As regras devolvem a mensagem de erro, em vez de a escreverem logo na página. Deem duas vantagens desta forma de trabalhar. Resposta: 
3
1. Permite testar cada regra sozinha na Console ou reutilizá-la (como no cálculo do preço) sem mexer na página.
2. Separa a lógica de validação da parte visual do HTML, deixando o código mais limpo e fácil de corrigir.

A acessibilidade: O que acontece, para quem usa um leitor de ecrã, graças ao aria-describedby, ao aria-invalid e ao focus() no primeiro campo errado? Resposta: 
4
O focus() leva o utilizador logo para o primeiro campo errado, o aria-invalid avisa o leitor de ecrã que o campo tem um erro e o aria-describedby faz o leitor ler a mensagem de erro desse campo automaticamente

O blur e o input: Porque é que, num campo sem erro, não validamos a cada letra (evento input)? O que ia ver quem começasse a escrever o e-mail? Resposta: 
5
O blur e o input: Porque o utilizador ainda está a escrever. Se validássemos a cada letra, mal ele escrevesse a primeira letra do e-mail aparecia logo um erro antes de ter tempo de acabar.





