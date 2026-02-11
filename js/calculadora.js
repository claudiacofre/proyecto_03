// Calculadora del Refugio Animal 🐶🐱//

const nombreRefugio = "Patitas Felices 🐾";

// Función principal del juego

function calculadora() {
  alert(`Bienvenido a la Calculadora del Refugio ${nombreRefugio} `);

  // Pedir números
  const numero1 = parseFloat(prompt("Ingresa el primer número:"));
  const numero2 = parseFloat(prompt("Ingresa el segundo número:"));

  // Validar números
  if (isNaN(numero1) || isNaN(numero2)) {
    alert("Debes ingresar números válidos ❌");
    console.log("Error: Números inválidos ❌");
    return;
  }

  // Elegir operación
  const operacion = prompt(
    "Elige una operación:\n" +
      "1 - Sumar\n" +
      "2 - Restar\n" +
      "3 - Multiplicar\n" +
      "4 - Dividir",
  );

  let resultado;
  let nombreOperacion;

  switch (operacion) {
    case "1":
      resultado = numero1 + numero2;
      nombreOperacion = "Suma";
      break;

    case "2":
      resultado = numero1 - numero2;
      nombreOperacion = "Resta";
      break;

    case "3":
      resultado = numero1 * numero2;
      nombreOperacion = "Multiplicación";
      break;

    case "4":
      if (numero2 === 0) {
        alert("No se puede dividir por cero ❌");
        console.log("Error: División por cero ❌");
        return;
      }
      resultado = numero1 / numero2;
      nombreOperacion = "División";
      break;

    default:
      alert("Opción no válida ❌");
      console.log("Operación no válida ❌");
      return;
  }

  // Mostrar resultado
  alert(`Resultado de la ${nombreOperacion}: ${resultado}`);
  console.log(`Operación: ${nombreOperacion}, Resultado: ${resultado}`);
}

export { calculadora };
