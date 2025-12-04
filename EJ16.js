function procesarListaP(lista) {
    return new Promise(resolve => {
        let procesados = 0;

        lista.forEach(numero => {
            const tiempo = Math.random() * (1500 - 500) + 500;

            setTimeout(() => {
                console.log(`Procesando ${numero}...`);
                procesados++;

                if (procesados === lista.length) {
                    resolve("Proceso completado");
                }
            }, tiempo);
        });
    });
}

procesarListaP([1, 2, 3])
    .then(msg => console.log(msg));
