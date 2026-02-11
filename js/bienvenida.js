function preguntarNombre() {
  let nombre = prompt(
    "¡Bienvenid@ a Patitas Felices! 🐶🐱\n¿Cuál es tu nombre?",
  );
  if (nombre && nombre.trim() !== "") {
    alert(
      `¡Hola ${nombre}! \nGracias por visitar nuestro Refugio, disfruta tu estadia. 🐾`,
    );
    console.log(`¡Bienvenid@ ${nombre}, a nuestro Refugio Animal 🐶🐱💖!`);
  } else {
    alert("Gracias por visitarnos 🐾");
    console.log(
      "¡Bienvenid@ a nuestro Refugio Animal 🐶🐱! \nAunque no ingresaste tu nombre :(",
    );
  }
}

export { preguntarNombre };
