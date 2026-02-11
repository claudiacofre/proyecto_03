import { refugio } from "./refugio.js";

const MESES_MAX_PARA_SER_CACHORRO = 12;

function filtrarMascotas(tipo) {
  return refugio.mascotas.filter((animal) => animal.especie === tipo);
}

function calcularEdad(edad) {
  if (edad < MESES_MAX_PARA_SER_CACHORRO) {
    // Si la edad es menor a 12 meses, mostramos en meses
    let mesText = edad === 1 ? "mes" : "meses";
    return `${edad} ${mesText}`;
  }

  let edadEnAnios = Math.floor(edad / 12);
  let anioText = edadEnAnios === 1 ? "año" : "años";
  return `${edadEnAnios} ${anioText}`;
}

function mostrarMascotas(mascotas) {
  if (mascotas.length === 0) {
    console.log("Ya no hay mascotas disponibles :(");
    return;
  }

  mascotas.forEach((animal) => {
    console.log(
      `- ¡Conoce a ${animal.nombre}, un ${animal.especie} de ${calcularEdad(animal.edad)}!`,
    );
  });
}

function encontrarMascotaPorTipo(tipo) {
  return refugio.mascotas.find((animal) => animal.especie === tipo);
}

function retirarMascota(mascota) {
  const indexMascotas = refugio.mascotas.findIndex(
    (m) => m.nombre === mascota.nombre,
  );
  if (indexMascotas === -1) {
    console.log("Mascota no encontrada :c");
    return;
  }
  refugio.mascotas.splice(indexMascotas, 1);
}

export {
  filtrarMascotas,
  mostrarMascotas,
  MESES_MAX_PARA_SER_CACHORRO,
  encontrarMascotaPorTipo,
  retirarMascota,
};
