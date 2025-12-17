/*
2. Entrega de paquetes con tiempos variables
Enunciado
    Una empresa de mensajería tiene varios paquetes para entregar. Cada entrega tarda un
    tiempo distinto y el sistema debe ejecutar todas las entregas en paralelo. Al final debe
    mostrar cuáles paquetes se entregaron primero y consolidar un resumen final.
Requerimientos
    • Ejecutar entregas de forma simultánea.
    • Registrar orden real de finalización.
    • Mostrar errores si alguna entrega falla.
    • Consolidar un informe final.
Datos de entrada
    • Lista de paquetes (ID + tiempo estimado de entrega).
Datos de salida
    • Resultado de cada entrega.
    • Orden en que finalizó cada una.
    • Informe final consolidado.
 */

const paquetes = [
  { ID: "Paquete01", tiempo: 2000 },
  { ID: "Paquete02", tiempo: 3000 },
  { ID: "Paquete03", tiempo: 3000 },  
  { ID: "Paquete04", tiempo: 2000 },
  { ID: "Paquete05", tiempo: 1000 }, 
];

function entregarPaquete(paquete) {
  return new Promise((resolve, reject) => {
    console.log(`Entregando paquete ${paquete.ID}.`);

    setTimeout(() => {
        {
            if(paquete.ID === "Paquete03")
            {
                reject(`Error en la entrega del ${paquete.ID}`);
            }
            else
            {
                resolve(paquete.ID);
            }
        }
    }, paquete.tiempo);
  });
}

function procesarEntregas(paquetes) {
  let ordenFinal = [];
  let entregados = 0;
  let fallas = 0;
  let terminados = 0;

  for (let i = 0; i < paquetes.length; i++) 
    {
        let paqueteActual = paquetes[i];

        entregarPaquete(paqueteActual)
        .then((id) => {
            console.log("Entregado " + id);
            ordenFinal.push(id);
            entregados++;
            terminados++;

            if(terminados === paquetes.length)
            { 
                mostrarResumen(ordenFinal, entregados, fallas);
            }
        })
        .catch((error) => {
            console.log(error);
            fallas++;
            terminados++;

            if(terminados === paquetes.length)
            { 
                mostrarResumen(ordenFinal, entregados, fallas);
            }
        })
    }
}

function mostrarResumen(ordenFinal, entregados, fallas) {
  console.log("\nOrden finalizado:");
  console.log(ordenFinal);
  console.log(`\nTotal entregados: ${entregados}`);
  console.log(`Total fallidos: ${fallas}`);
}

procesarEntregas(paquetes);