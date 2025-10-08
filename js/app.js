let btningresar = document.getElementById("btningresar");
function ingresar(){
    let correo = document.getElementById("correo").value;
    let numero2 = document.getElementById("contrasena").value;
    let mostrarResultado = document.getElementById("mostarResultado");
    
    if(correo ==""|| contrasena ==""){
        mostrarResultado.innerHTML = "<p>El correo o la contraseña estan incompletos</p>";
    }
    else{
        mostrarResultado.innerHTML = "<p>Se logeo corectamente</p>";
    }

}

btningresar.addEventListener("click", ingresar);