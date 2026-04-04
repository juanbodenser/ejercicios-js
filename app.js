// let nombre = "Juan";
// let edad = 37;
// let comidaFavorita = "Tom Sab Kraduk Moo";

// console.log(`Hola me llamo ${nombre}, dentro de 5 años tendré ${edad + 5} años, y mi comida favorita es y seguirá siendo: ${comidaFavorita}`)
// ----------------------------
// let nombre = "Juan"
// let edad = 37;

// puedeEntrar = edad >= 18 ? "Puedes entrar" : "No puedes entrar";
// console.log(puedeEntrar);

// if (edad >= 30) {
//     console.log(`${nombre} tienes: Entrada VIP`);
// } else if (edad >= 18) {
//     console.log(`${nombre} puedes entrar`);
// } else {
//     console.log(`${nombre} no puedes entrar`);
// }
// -------------------------------------------

function verificarAcceso(nombre, edad, tieneEntrada) {
    if (tieneEntrada && edad >= 30) {
        console.log(`${nombre}, tienes entrada VIP`);
    } else if (tieneEntrada && edad >= 18) {
        console.log(`${nombre}, puedes entrar`);
    } else {
        console.log(`${nombre}, no puedes entrar.`);
    }
}

verificarAcceso("Juan", 37, true);
verificarAcceso("Ana", 16, true);
verificarAcceso("Luis", 25, false);