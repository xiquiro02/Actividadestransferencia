/*
1. Gestión de una cola de atención
Enunciado
  Un módulo de soporte registra solicitudes de usuarios. Cada solicitud tarda un tiempo
  distinto en ser atendida. Aunque el sistema atiende cada solicitud por turno (una a la vez),
  el aprendiz debe simular el tiempo de espera, registrar el orden de atención y calcular la
  duración total del proceso.
Requerimientos
  • Procesar solicitudes de manera secuencial.
  • Registrar inicio y fin de cada atención.
  • Identificar el tiempo total del proceso.
  • Usar asincronía controlada (callback, promesa o async/await).
Datos de entrada
  • Lista de usuarios con un tiempo estimado de atención.
Datos de salida
  • Orden real de atención.
  • Tiempo de atención por usuario.
  • Tiempo total del proceso.
*/

const usuarios = [
  { turno: 1, nombre: "Ximena", tiempoAtencion: 2000 },
  { turno: 2, nombre: "Sofia", tiempoAtencion: 3000 },
  { turno: 3, nombre: "Alberto", tiempoAtencion: 1500 },  
  { turno: 4, nombre: "Sandra", tiempoAtencion: 2500 },
  { turno: 5, nombre: "Andrea", tiempoAtencion: 1500 }, 
];

function atenderUsuario(usuario){
  return new Promise((resolve, reject) => {
    console.log("Iniciando atención..");
    const {turno, nombre, tiempoAtencion} = usuario;
    console.log(`Turno: ${turno} - ${nombre}`);
    
    setTimeout(() => {
      console.log(`Tiempo de atención finalizado: ${tiempoAtencion} ms`);
      resolve(tiempoAtencion);
    }, tiempoAtencion);
    
  });
}

async function procesarUsuarios(usuarios) {
  let tiempoTotal = 0;

  for (const usuario of usuarios) {
    const tiempo = await atenderUsuario(usuario);
    tiempoTotal += tiempo;
  }

  console.log(`\n Tiempo total: ${tiempoTotal} ms`);
}

procesarUsuarios(usuarios);
