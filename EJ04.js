try {
    JSON.parse("texto inválido");
} catch (e) {
    console.log(e.name);
    console.log(e.message);
}
