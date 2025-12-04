function procesarListaA(lista) {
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

async function ejecutar() {
    const mensaje = await procesarListaA([1, 2, 3]);
    console.log(mensaje);
}

ejecutar();
