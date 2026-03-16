// Exercico 7d Quantidade de litros de combustível gasta em uma viagem:
let tempo = parseFloat(prompt("Informe em horas o tempo gasto na viagem:"));
let velocidade = parseFloat(prompt("Informe a velocidade média em km/h durante a viagem:"));
let distancia = tempo * velocidade;
let litros_usados = distancia / 12;

alert(`A velocidade média é de: ${velocidade} km/h, o tempo gasto na viagem é de: ${tempo} horas , a distância percorrida é de ${distancia} km, e a quantidade de litros usados na viagem é de ${litros_usados} litros`
);