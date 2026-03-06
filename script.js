function sortear() {

let n1 = Math.floor(Math.random() * 101);
let n2 = Math.floor(Math.random() * 101);

let soma = n1 + n2;
let resultado;

if (soma <= 100) {
    resultado = soma * 3;
    calculo = "(" + n1 + " + " + n2 + ") * 3 = " + resultado;
} else {
    resultado = soma * 5;
    calculo = "(" + n1 + " + " + n2 + ") * 5 = " + resultado;
}

document.getElementById("resultado").innerHTML =
"Números sorteados: " + n1 + " e " + n2 + "<br>" + calculo;

}