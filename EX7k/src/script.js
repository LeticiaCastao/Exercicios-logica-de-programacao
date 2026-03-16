// Exercico 7k Conversão em dólar de um valor lido em real:
let cotacaoDolar = parseFloat(prompt("Informe o valor da cotação do dólar: "));
let valorEmReais = parseFloat(prompt("Informe a quantidade em reais disponíveis: "));

let valorEmDolares = valorEmReais / cotacaoDolar;

alert(`O valor convertido em dólares é de: ${valorEmDolares}`);