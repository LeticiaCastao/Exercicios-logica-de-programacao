// Exercico 7f Troca de valores:
let valora = parseInt(prompt('Digite o valor de A'));
let valorb = parseInt(prompt('Digite o valor de B'));

let temp;

temp = valora;
valora = valorb;
valorb = temp;

document.querySelector("#text").innerText = `O novo valor de A é ${a} e o novo valor de B é ${b}`;