function cargarMensajeA() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Mensaje cargado");
        }, 1000);
    });
}

async function ejecutar() {
    const mensaje = await cargarMensajeA();
    console.log(mensaje);
}

ejecutar();
