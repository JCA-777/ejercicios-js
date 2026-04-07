/*let nombre = "Jenn";
console.log("Hola, " + nombre + "!");
alert("Hola, " + nombre + "!");
*/

/*let numero = 7
if (numero > 0) {
    alert("El número " + numero + " es POSITIVO")
}
else if (numero <0) {
    alert("El número " + numero + " es NEGATIVO")
}
else {
    alert("El número es CERO")
}
*/

/*for (let i = 1; i <= 9; i++) {
    console.log("Número: " + i);
}
*/
/*
let claveGuardada = "BLACKPINK"
let intentoUsuario = prompt("Ingrese aquí la contraseña")
if (intentoUsuario === claveGuardada) {
    alert("¡ACCESO CONCEDIDO! WOOOHOOO!!! ;) " );
} else {
    alert("CONTRASEÑA INCORRECTA. BOOOO!!!")
}
*/

document.getElementById("btnArriba").addEventListener("click",function() {
    window.scrollTo({
    top: 0,
    behavior: "smooth"
    });
});

