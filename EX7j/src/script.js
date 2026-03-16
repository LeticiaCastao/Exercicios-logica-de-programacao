// Exercico 7j Conversão em real de um valor lido em dólar
let cotacao = parseFloat(prompt("Informe o valor da cotação do dólar: "));
let dolares = parseFloat(prompt("Informe a quantidade de dólares disponíveis: "));

let valorDaConversao = cotacao * dolares;

alert (`O valor convertido em reais é de: ${valorDaConversao} `);