// Exercico 7e Valor de uma prestação em atraso:
let valorPrestacao = parseFloat(prompt("Informe o valor da prestação em atraso: "));
let taxaJuros = parseFloat(prompt("Informe o valor da taxa de juros: "));
let tempoAtraso = parseFloat(prompt("Informe o tempo de atraso: "));

let valorFinalPrestacao = valorPrestacao + (valorPrestacao * taxaJuros / 100) * tempoAtraso;

alert(`O valor da prestação em atraso é de ${valorFinalPrestacao}`);