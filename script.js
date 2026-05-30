const pantalla = document.getElementById("pantalla");

// Añade los números o símbolos a la pantalla
function agregar(valor) {
    pantalla.value += valor;
}

// Limpia toda la pantalla
function limpiar() {
    pantalla.value = "";
}

// Borra el último carácter introducido (la flecha)
function borrarUno() {
    pantalla.value = pantalla.value.slice(0, -1);
}

// Evalúa la operación matemática en pantalla
function calcular() {
    try {
        // eval realiza la operación string automáticamente (ej: "5+5" pasa a ser 10)
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        pantalla.value = "Error";
        setTimeout(limpiar, 1500); // Limpia el error después de 1.5 segundos
    }
}