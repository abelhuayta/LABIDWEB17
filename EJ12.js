function procesarLista(lista, callback) {
    let procesados = 0;

    lista.forEach(numero => {
        const tiempo = Math.random() * (1500 - 500) + 500;

        setTimeout(() => {
            console.log(`Procesando ${numero}...`);
            procesados++;

            if (procesados === lista.length) {
                callback("Proceso completado");
            }
        }, tiempo);
    });
}

procesarLista([1, 2, 3], mensaje => {
    console.log(mensaje);
});
