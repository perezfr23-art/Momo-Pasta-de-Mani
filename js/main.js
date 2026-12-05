//console.log
console.log ("Fabrica de Momo Pasta de Mani")

//alert
alert("Bienvenidos a la fabrica de Momo Pasta de Mani")

// Variables

let fabrica; 
fabrica = "Momo Pasta de Mani";
console.log(fabrica)

let variedadPastas = 6;
console.log(variedadPastas)

//const

const nacimiento = 2018;

console.log(nacimiento)

/*
//Valor primitivo


//prompt
let pasta = prompt("Ingrese la variedad de pasta que desea:");
console.log("pasta: " + pasta)

//parseInt

let numeroA = parseInt(prompt("Ingrese cantidad de pasta clasica que desea:"));
let numeroB = parseInt(prompt("Ingrese cantidad de pasta dulce que desea:"));
let resultado = numeroA + numeroB;
console.log(resultado)

//parsefloat

let precioA = parseFloat(prompt("Ingrese el precio de la pasta clasica:"));
let precioB = parseFloat(prompt("Ingrese el precio de la pasta dulce:"));
let resultado2 = precioA + precioB;
console.log(resultado2)
    

*/



//control de flujo : stock: pedidos de pastas de mani


let totalGeneral = 0;
let seguirComprando = true;

// ESTRUCTURA DE REPETICIÓN (Bucle while)
while (seguirComprando) {
  let pastademani = prompt(
    "¿Qué pasta de maní deseás pedir?\n" +
    "1. Clásica ($5000)\n" +
    "2. Dulce ($5000)\n" +
    "3. Dulce de leche ($4800)\n" +
    "4. Dulce con cacao ($4600)\n" +
    "5. Con miel ($4500)\n" +
    "6. Con chocolate blanco ($3700)\n\n" +
    "Ingresá el número de opción o 'ESC' para terminar:"
  );

  // Verificamos condición de salida
  if (pastademani === null || pastademani.toUpperCase() === "ESC") {
    seguirComprando = false;
  } else {
    let precioUnitario = 0;
    let nombreVariedad = "";

    // ESTRUCTURA DE DECISIÓN (switch dentro del bucle)
    switch (pastademani) {
      case "1":
        precioUnitario = 5000;
        nombreVariedad = "Clásica";
        break;
      case "2":
        precioUnitario = 5000;
        nombreVariedad = "Dulce";
        break;
      case "3":
        precioUnitario = 4800;
        nombreVariedad = "Dulce de leche";
        break;
      case "4":
        precioUnitario = 4600;
        nombreVariedad = "Dulce con cacao";
        break;
      case "5":
        precioUnitario = 4500;
        nombreVariedad = "Con miel";
        break;
      case "6":
        precioUnitario = 3700;
        nombreVariedad = "Con chocolate blanco";
        break;
      default:
        alert("Opción no válida. Por favor, elegí un número del 1 al 6.");
    }

    // Validación condicional (if / else)
    if (precioUnitario > 0) {
      let cantidad = parseInt(prompt(`¿Qué cantidad de ${nombreVariedad} querés?`));

      if (!isNaN(cantidad) && cantidad > 0) {
        let subtotal = precioUnitario * cantidad;
        totalGeneral += subtotal;
        console.log(`Agregaste ${cantidad}x ${nombreVariedad} ($${subtotal}). Total acumulado: $${totalGeneral}`);
      } else {
        alert("Cantidad no válida. No se agregó este producto.");
      }
    }
  }
}

// Salida final
if (totalGeneral > 0) {
  alert(`¡Gracias por tu compra! El total final a pagar es: $${totalGeneral}`);
  console.log(`Compra finalizada. Total: $${totalGeneral}`);
} else {
  alert("No realizaste ningún pedido.");
  console.log("No se registró ninguna compra.");
}

