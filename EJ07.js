try {
    let x = null;
    x.nombre;
} catch (e) {
    if (e instanceof TypeError) {
        console.log("TypeError detectado");
    } else {
        console.log("Otro error");
    }
}
