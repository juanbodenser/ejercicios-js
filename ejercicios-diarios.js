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

// function verificarAcceso(nombre, edad, tieneEntrada) {
//     if (tieneEntrada && edad >= 30) {
//         console.log(`${nombre}, tienes entrada VIP`);
//     } else if (tieneEntrada && edad >= 18) {
//         console.log(`${nombre}, puedes entrar`);
//     } else {
//         console.log(`${nombre}, no puedes entrar.`);
//     }
// }

// verificarAcceso("Juan", 37, true);
// verificarAcceso("Ana", 16, true);
// verificarAcceso("Luis", 25, false);

let usuarios = [
    { nombre: "Juan", edad: 37, tieneEntrada: true },
    { nombre: "Ana", edad: 16, tieneEntrada: true },
    { nombre: "Luis", edad: 25, tieneEntrada: false },
    { nombre: "José", edad: 19, tieneEntrada: true }
];

// function verificarAccesoV2 (usuarios) {
//     if (!usuarios.tieneEntrada) {
//         console.log(`${usuarios.nombre} no puedes entrar. Compra tu entrada primero.`);
//         return;
//     }

//     if (usuarios.edad >= 30) {
//         console.log(`${usuarios.nombre}, tienes entrada VIP.`);
//     } else if (usuarios.edad >= 18) {
//         console.log(`${usuarios.nombre} tienes un pase estándar.`);
//     } else {
//         console.log(`${usuarios.nombre} no puedes entrar, y no puedes devolver tu entrada. Lo sentimos.`)
//     }
// }

// for (let i = 0; i < usuarios.length; i++) {
//     verificarAccesoV2(usuarios[i]);
// }

function puedenEntrar(usuarios) {
    const entran = [];
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].tieneEntrada && usuarios[i].edad >= 18) {
            entran.push(usuarios[i].nombre);
        }
    }
    return entran;
}

const resultado = puedenEntrar(usuarios);

console.log(resultado);