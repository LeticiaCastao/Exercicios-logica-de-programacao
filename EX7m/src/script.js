// Exercico 7m Quadrado da soma dos três valores lidos:
let valorA = parseFloat(prompt("Informe o valor de A: "));
let valorB = parseFloat(prompt("Informe o valor de B: "));
let valorC = parseFloat(prompt("Informe o valor de C: "));

let somaValores = (valorA + valorB + valorC);
let quadradoDaSoma = somaValores * somaValores;

alert(`O quadrado da soma dos três valores é de: ${quadradoDaSoma}`);