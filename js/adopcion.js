import { encontrarMascotaPorTipo, retirarMascota } from "./mascotas.js";

function adoptar() {
  const SI = 1;
  const NO = 2;
  const CANCEL = 0;
  const GATO = 1;
  const PERRO = 2;
  const NO_ADOPTAR = 3;
  let tipoDeMascota = "";
  let deseaAdoptar = true;

  console.log("¡Bienvenido al proceso de adopción! 🐾");
  console.log("Por favor, responde las siguientes preguntas:");
  console.log("==============================================");

  let opcion1 = Number(prompt("¿Deseas adoptar una mascota?\nSi = 1\nNo = 2"));

  while (deseaAdoptar) {
    if (opcion1 === CANCEL) {
      deseaAdoptar = false;
      alert("No adoptaste :c Gracias por visitar el refugio 🐾");
      console.log("No adoptaste :c Gracias por visitar el refugio 🐾");
      break;

    } else if (opcion1 === SI) {
      alert("¡Gracias por querer adoptar :D! ❤️");
    } else if (opcion1 === NO) {
      alert(
        "No adoptaste ninguna mascota :c Gracias por visitar el refugio 🐾",
      );
      console.log(
        "No adoptaste ninguna mascota :c Gracias por visitar el refugio 🐾",
      );
      deseaAdoptar = false;
    } else {
      alert("Debes ingresar 1 (Sí) o 2 (No) ❌");
      console.log("Opción inválida ❌");
      adoptar();
      break;
    }

    let opcion2 = Number(
      prompt(
        "¿Qué mascota deseas adoptar?\nGato = 1\nPerro = 2\nYa no quiero adoptar = 3",
      ),
    );

     if (isNaN(opcion2)) {
      alert("Debes ingresar un número válido ❌");
      console.log("Opción inválida ❌");
      return;
    }
    
    switch (opcion2) {
      case GATO:
        alert("Que alegría, vas a adoptar un gatito 🐱!");
        tipoDeMascota = "Gato";
        break;
      case PERRO:
        alert("Que alegría, vas a adoptar un perrito 🐶!");
        tipoDeMascota = "Perro";
        break;
      case NO_ADOPTAR:
        alert("No adoptaste :c Gracias por visitar el refugio 🐾");
        console.log("No adoptaste :c Gracias por visitar el refugio 🐾");
        deseaAdoptar = false;
        break;
    }

    if (opcion2 === CANCEL) {
      deseaAdoptar = false;
      alert("No adoptaste :c Gracias por visitar el refugio 🐾");
      console.log("No adoptaste :c Gracias por visitar el refugio 🐾");
      break;
    }
  
    if (!deseaAdoptar) {
      break;
    }

    const mascota = encontrarMascotaPorTipo(tipoDeMascota);
    
    if (!mascota) {
      alert(`Oh, no pudiste adoptar ${tipoDeMascota} :(`);
      console.log("No pudiste adoptar una mascota :(");
      return;
    }
    retirarMascota(mascota);
    alert(
      `Felicidades, has adoptado un ${tipoDeMascota}! \nSu nombre es ${mascota.nombre} :D`,
      console.log(
        `Felicidades, has adoptado un ${tipoDeMascota}! y su nombre es ${mascota.nombre} :D`,
      ),
    );

    const continuar = confirm("¿Deseas adoptar otra mascota?");
    if (!continuar) {
      deseaAdoptar = false;
    }

    if (!deseaAdoptar) {
      break;
    }
  }
}

export { adoptar };
