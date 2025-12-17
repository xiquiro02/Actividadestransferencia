/*
5. Integración de servicios: disponibilidad, datos del usuario, historial y
recomendaciones
Enunciado
Un sistema central debe preparar la información de un usuario consultando cuatro
servicios externos:
    1. Servicio A: disponibilidad de un recurso.
    2. Servicio B: información detallada del usuario.
    3. Servicio C: historial de acciones.
    4. Servicio D: motor de recomendaciones (depende de la información de los servicios B y C).
El aprendiz debe simular todo el flujo utilizando asincronía avanzada, integrando procesos
dependientes y paralelos, registrando tiempo, orden y validaciones.
Requerimientos
    • Ejecutar varios servicios en paralelo.
    • Controlar dependencias del servicio D.
    • Generar informe final unificado.
    • Registrar tiempo total y tiempo por servicio.
    • Manejar errores tanto aislados como globales.
Datos de entrada
    • ID del usuario.
    • Tiempo simulado por cada servicio.
    • Parámetro que indica si algún servicio debe fallar (para evaluar manejo de errores).
Datos de salida
    • Resultado de cada servicio.
    • Informe central detallado.
    • Orden real de finalización.
    • Estado general del sistema (“Integración exitosa” o error general).
 */

const usuario = {
  id: "User2001"
};

const fallos = {
  A: false,
  B: false,
  C: false,
  D: false
};

function servicioA() {
  return new Promise((resolve, reject) => {
    let tiempo = 2000;
    setTimeout(() => {
        resolve({ servicio: "A", mensaje: "Recurso disponible", tiempo });
        // reject({ servicio: "A", mensaje: "Recurso no disponible", tiempo });
    }, tiempo);
  });
}

function servicioB() {
  return new Promise((resolve, reject) => {
    let tiempo = 3000;
    setTimeout(() => {
        resolve({ servicio: "B", mensaje: "Datos del usuario cargados", tiempo });
        // reject({ servicio: "B", mensaje: "Error datos usuario", tiempo });
    }, tiempo);
  });
}

function servicioC() {
  return new Promise((resolve, reject) => {
    let tiempo = 1500;
    setTimeout(() => {
        resolve({ servicio: "C", mensaje: "Historial cargado", tiempo });
        // reject({ servicio: "C", mensaje: "Error historial", tiempo });
    }, tiempo);
  });
}

function servicioD(datosUsuario, historial) {
  return new Promise((resolve, reject) => {
    let tiempo = 1000;
    setTimeout(() => {
        resolve({ servicio: "D", mensaje: "Recomendaciones generadas", tiempo });
        // reject({ servicio: "D", mensaje: "Error recomendaciones", tiempo });
    }, tiempo);
  });
}

function integrarServicios(usuario) {

  let resultados = [];
  let tiempos = [];
  let orden = [];

  let datosUsuario = null;
  let historial = null;

  let terminados = 0;
  let errorGlobal = false;
  let tiempoTotal = 0;

  function verificarFin() {
    if (terminados === 4) {
      console.log("\nInforme final");
      console.log("\nResultados:", resultados);
      console.log("\nTiempos:", tiempos);
      console.log("\nOrden de finalización:", orden);
      console.log(
        "\nEstado general:",
        errorGlobal ? "Error general" : "Integración exitosa"
      );
      console.log("\nTiempo total:", tiempoTotal, "ms");
    }
  }

  servicioA()
    .then(resultado => {
      console.log(resultado.mensaje);
      resultados.push(resultado.mensaje);
      tiempos.push({ servicio: resultado.servicio, tiempo: resultado.tiempo });
      orden.push(resultado.servicio);
      tiempoTotal += resultado.tiempo;
      terminados++;
      verificarFin();
    })
    .catch(error => {
      console.log(error.mensaje);
      resultados.push(error.mensaje);
      errorGlobal = true;
      tiempoTotal += error.tiempo;
      orden.push(error.servicio);
      terminados++;
      verificarFin();
    });

  servicioB()
    .then(resultado => {
      console.log(resultado.mensaje);
      datosUsuario = resultado;
      resultados.push(resultado.mensaje);
      tiempos.push({ servicio: resultado.servicio, tiempo: resultado.tiempo });
      orden.push(resultado.servicio);
      tiempoTotal += resultado.tiempo;
      terminados++;
      verificarFin();

      if (datosUsuario && historial) ejecutarServicioD();
    })
    .catch(error => {
      console.log(error.mensaje);
      resultados.push(error.mensaje);
      errorGlobal = true;
      terminados += 2; 
      verificarFin();
    });

  servicioC()
    .then(resultado => {
      console.log(resultado.mensaje);
      historial = resultado;
      resultados.push(resultado.mensaje);
      tiempos.push({ servicio: resultado.servicio, tiempo: resultado.tiempo });
      orden.push(resultado.servicio);
      tiempoTotal += resultado.tiempo;
      terminados++;
      verificarFin();

      if (datosUsuario && historial) ejecutarServicioD();
    })
    .catch(error => {
      console.log(error.mensaje);
      resultados.push(error.mensaje);
      errorGlobal = true;
      terminados += 2; 
      verificarFin();
    });

  function ejecutarServicioD() {
    servicioD(datosUsuario, historial)
      .then(resultado => {
        console.log(resultado.mensaje);
        resultados.push(resultado.mensaje);
        tiempos.push({ servicio: resultado.servicio, tiempo: resultado.tiempo });
        orden.push(resultado.servicio);
        tiempoTotal += resultado.tiempo;
        terminados++;
        verificarFin();
      })
      .catch(error => {
        console.log(error.mensaje);
        resultados.push(error.mensaje);
        errorGlobal = true;
        tiempoTotal += error.tiempo;
        orden.push(error.servicio);
        terminados++;
        verificarFin();
      });
  }
}

integrarServicios(usuario);
