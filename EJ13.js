function cargarMensajeP() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Mensaje cargado");
        }, 1000);
    });
}

cargarMensajeP().then(mensaje => {
    console.log(mensaje);
});
