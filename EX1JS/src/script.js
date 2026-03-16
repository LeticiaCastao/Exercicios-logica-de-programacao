//Celsius
function converter() {
    let celsius = parseFloat(document.getElementById('celsius').value);

    let resultado = (9 * celsius + 160) / 5;

    document.getElementById('resultado').innerText = resultado + "F";
}