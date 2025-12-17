/*
4. Procesamiento de pedidos con pasos obligatorios y opcionales
Enunciado
Un sistema de ventas debe procesar pedidos en el siguiente flujo:
    1. Validar stock (obligatorio).
    2. Calcular costos finales (obligatorio).
    3. Generar recomendaciones al cliente (opcional).
    4. Enviar factura electrónica (obligatorio, pero depende de los dos primeros pasos).
El aprendiz debe simular este proceso asincrónico controlando dependencias, tiempo de
ejecución y manejo de errores.
Requerimientos
    • Control estricto del orden de pasos obligatorios.
    • Permitir que la recomendación se procese en paralelo sin bloquear el flujo.
    • Generar factura solo si los pasos obligatorios son exitosos.
    • Mostrar el orden real de ejecución y finalización.
Datos de entrada
    • ID del pedido.
    • Tiempos estimados por cada proceso.
Datos de salida
    • Resultados individuales.
    • Flujo real de ejecución.
    • Factura generada o error del sistema.
*/

const pedido = {
  id: "Pedido1001"
};

function validarStock(pedido) {
  return new Promise((resolve, reject) => {
    let tiempo = 2000;
    console.log("Iniciando validación de stock...");

    setTimeout(() => {
      resolve({ mensaje: "Stock validado", tiempo });
      // reject({ mensaje: "Stock insuficiente", tiempo });
    }, tiempo);
  });
}

function calcularCostos(pedido) {
  return new Promise((resolve, reject) => {
    let tiempo = 3000;
    console.log("Calculando costos finales...");

    setTimeout(() => {
      resolve({ mensaje: "Costos calculados", tiempo });
      // reject({ mensaje: "Error en costos", tiempo });
    }, tiempo);
  });
}

function generarRecomendaciones(pedido) {
  return new Promise((resolve, reject) => {
    let tiempo = 1500;
    console.log("Generando recomendaciones...");

    setTimeout(() => {
      resolve({ mensaje: "Recomendaciones generadas", tiempo });
      // reject({ mensaje: "No se generaron recomendaciones", tiempo });
    }, tiempo);
  });
}

function enviarFactura(pedido) {
  return new Promise((resolve, reject) => {
    let tiempo = 1000;
    console.log("Enviando factura electrónica...\n");

    setTimeout(() => {
      resolve({ mensaje: "Factura enviada", tiempo });
      // reject({ mensaje: "No se envio Factura", tiempo });
    }, tiempo);
  });
}

function procesarPedido(pedido){

    validarStock(pedido)
    .then((resultado) => {
        console.log(resultado.mensaje);
    })
    .catch((error) => {
        console.log(error.mensaje);
    });

    calcularCostos(pedido)
    .then((resultado) => {
        console.log(resultado.mensaje);
    })
    .catch((error) => {
        console.log(error.mensaje);
    });

    generarRecomendaciones(pedido)
        .then((resultado) => {
        console.log(resultado.mensaje);
    })
    .catch((error) => {
        console.log(error.mensaje);
    });

    enviarFactura(pedido)
    .then((resultado) => {
        console.log(resultado.mensaje);
    })
    .catch((error) => {
        console.log(error.mensaje);
    });

}

procesarPedido(pedido);