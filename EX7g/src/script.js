// Exercico 7g Adição e Multiplicação
let valorA = parseFloat(prompt("Informe o valor de A: "));
let valorB = parseFloat(prompt("Informe o valor de B: "));
let valorC = parseFloat(prompt("Informe o valor de C: "));
let valorD = parseFloat(prompt("Informe o valor de D: "));

let somaAB = valorA + valorB;
let somaAC = valorA + valorC;
let somaAD = valorA + valorD;
let somaBC = valorB + valorC;
let somaBD = valorB + valorD;
let somaCD = valorC + valorD;

let multiAB = valorA * valorB;
let multiAC = valorA * valorC; 
let multiAD = valorA * valorD; 
let multiBC = valorB * valorC; 
let multiBD = valorB * valorD; 
let multiCD = valorC * valorD; 

alert("Resultados das operações: ")

alert(`A soma de A + B é de: ${somaAB}`);
alert(`A soma de A + C é de: ${somaAC}`);
alert(`A soma de A + D é de: ${somaAD}`);
alert(`A soma de B + C é de: ${somaBC}`);
alert(`A soma de B + D é de: ${somaBD}`);
alert(`A soma de C + D é de: ${somaCD}`);

alert(`A multiplicação de A * B é de: ${multiAB}`);
alert(`A multiplicação de A * C é de: ${multiAC}`);
alert(`A multiplicação de A * D é de: ${multiAD}`);
alert(`A multiplicação de B * C é de: ${multiBC}`);
alert(`A multiplicação de B * D é de: ${multiBD}`);
alert(`A multiplicação de C * D é de: ${multiCD}`);