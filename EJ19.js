function dividirAsyncA(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (b === 0) {
                reject(new Error("No se puede dividir entre cero"));
            } else {
                resolve(a / b);
            }
        }, 1500);
    });
}

async function ejecutar() {
    try {
        const resultado = await dividirAsyncA(10, 2);
        console.log(resultado);
    } catch (e) {
        console.log(e.message);
    }
}

ejecutar();
