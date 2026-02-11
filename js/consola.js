import { refugio } from "./refugio.js";
import {
  filtrarMascotas,
  mostrarMascotas,
  MESES_MAX_PARA_SER_CACHORRO,
} from "./mascotas.js";

function capacidad() {
  console.log("Capacidad disponible: " + refugio.calcularCapacidadDisponible());
}

// Función para mostrar todas las mascotas
function todos() {
  mostrarMascotas(refugio.mascotas);
}

// Función para mostrar solo los gatos
function gatos() {
  const gatos = filtrarMascotas("Gato");
  mostrarMascotas(gatos);
}

// Función para mostrar solo los perros
function perros() {
  const perros = filtrarMascotas("Perro");
  mostrarMascotas(perros);
}

// Función para mostrar solo los cachorroa
function cachorros() {
  const cachorros = refugio.mascotas.filter(
    (animal) => animal.edad <= MESES_MAX_PARA_SER_CACHORRO,
  );
  mostrarMascotas(cachorros);
}

function adopcion(nombreAnimal) {
  let indexMascotas = refugio.mascotas.findIndex(
    (animal) => animal.nombre.toLowerCase() === nombreAnimal.toLowerCase(),
  );

  if (indexMascotas !== -1) {
    let adoptado = refugio.mascotas.splice(indexMascotas, 1)[0];
    console.log(
      `Felicidades! Adoptaste a ${adoptado.nombre}, que es un (${adoptado.especie}) 🐾.`,
    );
    return;
  }

  // Si no se encuentra en ninguno:
  console.log(
    `No se encontró a ninguna mascota con el nombre "${nombreAnimal}" :( ❌.`,
  );
}

export { todos, gatos, perros, cachorros, adopcion, capacidad };
