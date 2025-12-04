function dividirAsyncP(a, b) {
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

dividirAsyncP(10, 2)
    .then(res => console.log(res))
    .catch(err => console.log(err.message));
