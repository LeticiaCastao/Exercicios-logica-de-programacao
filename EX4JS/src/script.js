//Combustível

function calcular() {
let tempo = parseFloat(document.getElementById('tempo').value);
let velocidade = parseFloat(document.getElementById('velocidade').value);

let distancia = (tempo * velocidade);

let litros = (distancia / 12);

document.getElementById('tempo').value = "";
document.getElementById('velocidade').value = "";

alert('O valor da distacia é: ' + distancia + ' km');

alert('O tempo gasto na viagem foi: ' + tempo + 'horas');

alert('O valor de combustível usado em litros é: ' + litros.toFixed(2) + 'L' );
}