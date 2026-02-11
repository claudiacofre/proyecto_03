// Objeto con propiedades y un método

const refugio = {
  nombre: "Patitas Felices",
  ciudad: "Villa Alemana",
  capacidad: 35,
  fondos: 10000000,
  mostrarInfo: function () {
    console.log(
      "👉 Somos: " +
        this.nombre +
        ", ubicados en " +
        this.ciudad +
        ", con una capacidad máxima de: " +
        this.capacidad +
        " mascotas.",
    );
  },
  mascotas: [
    { nombre: "Luna", especie: "Perro", edad: 36 },
    { nombre: "Milo", especie: "Gato", edad: 22 },
    { nombre: "Mia", especie: "Perro", edad: 1 },
    { nombre: "Rocky", especie: "Perro", edad: 60 },
    { nombre: "Kelly", especie: "Gato", edad: 8 },
    { nombre: "Nina", especie: "Gato", edad: 12 },
    { nombre: "Max", especie: "Perro", edad: 48 },
    { nombre: "Lola", especie: "Gato", edad: 36 },
    { nombre: "Canela", especie: "Perro", edad: 2 },
    { nombre: "Lily", especie: "Gato", edad: 4 },
    { nombre: "Ceniza", especie: "Perro", edad: 3 },
  ],
  calcularCapacidadDisponible: function () {
    return this.capacidad - this.mascotas.length;
  },
  anadirFondos: function (cantidad) {
    if (cantidad === undefined) {
      cantidad = prompt("Ingrese la cantidad de fondos a añadir :D");
    }
    if (cantidad === 0) {
      console.log("La cantidad debe ser mayor a 0 obvio");
      return;
    }
    if (cantidad < 0) {
      console.log("La cantidad debe ser un número positivo ^^");
      return;
    }
    if (isNaN(Number(cantidad))) {
      console.log("La cantidad debe ser un número :(");
      return;
    }
    this.fondos += cantidad;
    console.log("Se añadieron " + cantidad + " a los fondos, muchísimas gracias :D");
  },
  mostrarFondos: function () {
    console.log("👉 Nuestros fondos actuales son: " + this.fondos + ".");
  },
  alimentarMascotas: function () {
    this.mascotas.forEach((mascota) => {
      console.log(" alimentando a " + mascota.nombre);
      this.fondos -= mascota.edad * 1000;
    });
    alert("¡Has alimentado a todas las mascotas del Refugio! 🍖🐟🐾");
      console.log("Las mascotas están felices y satisfechas, mil gracias :D \n🐶🐱💖");
  },
};

export { refugio };
