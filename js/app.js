let btnsumar = document.getElementById('btnsumar');
function realizarSuma(){
    let numero1 = document.getElementById("numero1").value;
    let numero2 = document.getElementById("numero2").value;
    let resultado = numero1 + numero2;
}
btnsumar.addEventListener("click",realizarSuma);