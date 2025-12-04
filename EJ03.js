try {
    throw new Error("Error provocado");
} catch (e) {
    console.log(e.message);
}
