//Fahrenheit
function converter() {
    let Fahrenheit = parseFloat(document.getElementById('Fahrenheit').value);

    let resultado = (Fahrenheit - 32) * (5/9);

    document.getElementById('resultado').innerText = resultado + "F";
}