function cargarUsuarioA() {
    return new Promise(resolve => {
        const tiempo = Math.random() * (1500 - 800) + 800;

        setTimeout(() => {
            resolve({ id: 1, nombre: "Juancito" });
        }, tiempo);
    });
}

async function ejecutar() {
    const usuario = await cargarUsuarioA();
    console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
}

ejecutar();
