const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll("button");

let expresion = "";

function actualizarPantalla(valor) {
    pantalla.value = valor || "0";
}

function limpiar() {
    expresion = "";
    actualizarPantalla("0");
}

function borrarUltimo() {
    expresion = expresion.slice(0, -1);
    actualizarPantalla(expresion);
}

function agregarValor(valor) {
    const operadores = ["+", "-", "*", "/", "%"];
    const ultimoCaracter = expresion.slice(-1);

    if (expresion === "" && operadores.includes(valor) && valor !== "-") {
        return;
    }

    if (operadores.includes(ultimoCaracter) && operadores.includes(valor)) {
        expresion = expresion.slice(0, -1) + valor;
        actualizarPantalla(expresion);
        return;
    }

    expresion += valor;
    actualizarPantalla(expresion);
}

function calcular() {
    if (!expresion) return;

    const expresionLimpia = expresion.replace(/[^0-9+\-*/.%]/g, "");
    if (!expresionLimpia) return;

    try {
        const resultado = Function(`"use strict"; return (${expresionLimpia})`)();
        if (!Number.isFinite(resultado)) {
            actualizarPantalla("Error");
            expresion = "";
            return;
        }
        const resultadoRedondeado = Math.round((resultado + Number.EPSILON) * 1e10) / 1e10;
        expresion = String(resultadoRedondeado);
        actualizarPantalla(expresion);
    } catch {
        actualizarPantalla("Error");
        expresion = "";
    }
}

botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        const valor = boton.dataset.valor;
        const accion = boton.dataset.accion;

        if (accion === "limpiar") {
            limpiar();
        } else if (accion === "borrar") {
            borrarUltimo();
        } else if (accion === "calcular") {
            calcular();
        } else if (valor) {
            agregarValor(valor);
        }
    });
});