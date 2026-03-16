// Exercico 7c Valor do Volume de uma lata de óleo:
let raio = parseFloat(prompt("Informe o raio da lata: "));
let altura = parseFloat(prompt("Informe a altura da lata: "));
let volume = Math.PI * (raio * raio) * altura;

alert(`O volume da lata de óleo é de: ` + volume);