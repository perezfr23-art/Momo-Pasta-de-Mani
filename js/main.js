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





//control de flujo : stock: pedidos de pastas de mani

const stockDisponible = {
  "1": 30,
  "2": 30,
  "3": 25,
  "4": 25,
  "5": 20,
  "6": 20
};

// FUNCION FLECHA
const Haystock = (stock, cantidad) => {
  return cantidad > 0 && cantidad <= stock;
};

// FUNCION EXPRESADA
const aplicarDescuento = function(total) {
  if (total > 20000) {
    return total - (total * 0.10);
  }

  return total;
};

// FUNCION DECLARADA
function registrarVenta(nombreCliente, totalFinal) {
  console.log(`Venta registrada a nombre de: ${nombreCliente}`);
  console.log(`Total pagado: $${totalFinal}`);
}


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
      const cantidadIngresada = prompt(
        `¿Qué cantidad de ${nombreVariedad} querés? Stock disponible: ${stockDisponible[pastademani]}`
      );

      if (cantidadIngresada === null) {
        alert("La carga de cantidad fue cancelada.");
      } else {
        const cantidad = parseInt(cantidadIngresada);
        const hayStock = Haystock(stockDisponible[pastademani], cantidad);

        if (hayStock) {
          const subtotal = precioUnitario * cantidad;
          stockDisponible[pastademani] -= cantidad;
          totalGeneral += subtotal;

          console.log(
            `Agregaste ${cantidad}x ${nombreVariedad} ($${subtotal}). ` +
            `Stock restante: ${stockDisponible[pastademani]}`
          );
          alert(
            `Agregaste ${cantidad}x ${nombreVariedad}.\n` +
            `Subtotal agregado: $${subtotal}`
          );
        } else {
          alert(
            `Cantidad no válida o sin stock suficiente. Stock disponible: ` +
            `${stockDisponible[pastademani]}.`
          );
        }
      }
    }
  }
}

// Salida final
if (totalGeneral > 0) {
  const totalConDescuento = aplicarDescuento(totalGeneral);
  const montoDescuento = totalGeneral - totalConDescuento;

  let nombreCliente = prompt("¿Quién compra la pasta de maní?");

  if (nombreCliente === null || nombreCliente.trim() === "") {
    nombreCliente = "Cliente sin identificar";
  }

  registrarVenta(nombreCliente, totalConDescuento);

  alert(
    `¡Gracias por tu compra, ${nombreCliente}!\n` +
    `Subtotal: $${totalGeneral}\n` +
    `Descuento: $${montoDescuento}\n` +
    `Total final a pagar: $${totalConDescuento}`
  );
  console.log(
    `Compra finalizada. Subtotal: $${totalGeneral}. ` +
    `Descuento: $${montoDescuento}. Total: $${totalConDescuento}`
  );
} else {
  alert("No realizaste ningún pedido.");
  console.log("No se registró ninguna compra.");
}








