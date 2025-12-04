function validarEdad(edad) {
    if (edad < 0 || isNaN(edad)) {
        throw new Error("Edad inválida");
    }
}

try {
    validarEdad(-5);
} catch (e) {
    console.log(e.message);
}
