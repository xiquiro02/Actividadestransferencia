/**
3. Validación de un formulario con múltiples verificaciones externas
Enunciado
Un sistema debe validar un formulario realizando tres verificaciones asincrónicas:
    1. Validar correo en un servicio externo.
    2. Validar documento en una base remota.
    3. Validar disponibilidad del usuario en un registro global.
Las tres validaciones pueden ocurrir en paralelo, pero el sistema solo puede continuar si
todas responden satisfactoriamente.
Requerimientos
    • Ejecutar las validaciones en paralelo.
    • Capturar errores individuales y globales.
    • Consolidar un objeto con los estados de validación.
    • Medir el tiempo total del proceso.
Datos de entrada
    • Datos básicos del usuario (correo, documento, nombre).
    • Tiempos simulados de respuesta de cada verificación.
Datos de salida
    • Estado individual de cada validación.
    • Resultado final: “Formulario validado” o “Validación fallida”.
    • Tiempo total del proceso.
 */

const usuario = {
  correo: "ximenaquiro02@gmail.com",
  documento: "1005386499",
  nombre: "Ximena"
};

function validarCorreo(correo) {
  return new Promise((resolve, reject) => {
    let tiempo = 2000;
    setTimeout(() => {
        if(correo === "ximenaquiro02@gmail.com")
        {
            resolve({ mensaje: "Correo válido", tiempo });
        }
        else
        {
            reject({ mensaje: "Correo inválido", tiempo });
        }
    }, tiempo);
  });
}

function validarDocumento(documento) {
  return new Promise((resolve, reject) => {
    let tiempo = 3000;
    setTimeout(() => {
        if(documento.length == 10)
        {
            resolve({ mensaje: "Documento válido", tiempo });
        }
        else
        {
            reject({ mensaje: "Documento inválido", tiempo });
        }
    }, tiempo);
  });
}

function validarUsuario(nombre) {
  return new Promise((resolve, reject) => {
    let tiempo = 1000;
    setTimeout(() => {
        if(nombre !== "")
        {
            resolve({ mensaje: "Usuario válido", tiempo });
        }
        else
        {
            reject({ mensaje: "Usuario inválido", tiempo });
        }
    }, tiempo);
  });
}

function validarFormulario(usuario) {

  let resultados = {
    correo: "",
    documento: "",
    usuario: ""
  };

  let terminadas = 0;
  let errores = 0;
  let totalTiempo = 0;

  validarCorreo(usuario.correo)
    .then((resultado) => {
      resultados.correo = "Ok";
      console.log(resultado.mensaje);
      totalTiempo += resultado.tiempo;
      terminadas++;
      revisarFin();
    })
    .catch((error) => {
      resultados.correo = "Error";
      console.log(error.mensaje);
      totalTiempo += error.tiempo;
      errores++;
      terminadas++;
      revisarFin();
    });

  validarDocumento(usuario.documento)
    .then((resultado) => {
      resultados.documento = "Ok";
      console.log(resultado.mensaje);
      totalTiempo += resultado.tiempo;
      terminadas++;
      revisarFin();
    })
    .catch((error) => {
      resultados.documento = "Error";
      console.log(error.mensaje);
      totalTiempo += error.tiempo;
      errores++;
      terminadas++;
      revisarFin();
    });

  validarUsuario(usuario.nombre)
    .then((resultado) => {
      resultados.usuario = "Ok";
      console.log(resultado.mensaje);
      totalTiempo += resultado.tiempo;
      terminadas++;
      revisarFin();
    })
    .catch((error) => {
      resultados.usuario = "Error";
      console.log(error.mensaje);
      totalTiempo += error.tiempo;
      errores++;
      terminadas++;
      revisarFin();
    });

  function revisarFin() {
    if (terminadas === 3) 
    {
      console.log("\nEstado de cada validación:");
      console.log(resultados);
      if (errores === 0) 
        {
            console.log("\nFormulario validado");
        } 
      else 
        {
            console.log("\nValidación fallida");
        }
      console.log(`\nTiempo total del proceso: ${totalTiempo}`);
    }
  }
}

validarFormulario(usuario);