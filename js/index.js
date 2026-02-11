import { refugio } from "./refugio.js";
import {
  todos,
  gatos,
  perros,
  cachorros,
  adopcion,
  capacidad,
} from "./consola.js";
import { preguntarNombre } from "./bienvenida.js";
import { adoptar } from "./adopcion.js";
import { calculadora } from "./calculadora.js";

preguntarNombre();

refugio.mostrarInfo();

console.log("Adopta una adorable mascota ^^:");

todos();

console.log("Recuerda que puedes visitarlos agendando hora :D");
console.log("=========================================================");

console.log("👉 Puedes usar estas funciones desde la consola:");
console.log("-Escribe gatos() para ver solo los gatos 🐱.");
console.log("-Escribe perros() para ver solo los perros 🐶.");
console.log("-Escribe cachorros() para ver solo los cachorros 🍼.");
console.log("👉 Escribe adoptar() para adoptar una mascota del Refugio 🐶🐱.");
console.log("👉 Escribe alimentar() para alimentar a las mascotas 🍖🐟");
console.log("👉 Escribe donar() para realizar una donación al Refugio 💵💕.");
console.log("👉 Escribe fondos() para ver el dinero del Refugio 💰💖.");
console.log("👉 Escribe calculadora() para jugar con la Calculadora 🧮🐾.");

window.todos = todos;
window.gatos = gatos;
window.perros = perros;
window.cachorros = cachorros;
window.adopcion = adopcion;
window.capacidad = capacidad;
window.calculadora = calculadora;

window.donar = refugio.anadirFondos;

window.alimentar = function () {
  refugio.alimentarMascotas();
};
window.fondos = function () {
  refugio.mostrarFondos();
};

window.donar = function (monto) {
  refugio.anadirFondos(monto);
};

window.adoptar = function () {
  console.log("Adoptando mascota, espere por favor...");
  adoptar();
};
