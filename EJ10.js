function cargarUsuario(callback) {
    const tiempo = Math.random() * (1500 - 800) + 800;

    setTimeout(() => {
        const usuario = { id: 1, nombre: "Juancito" };
        callback(usuario);
    }, tiempo);
}

cargarUsuario(usuario => {
    console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
});
