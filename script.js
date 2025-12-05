const pantalla = document.getElementById("resultado");
const numeros = document.querySelectorAll(".numero");
const operadores = document.querySelectorAll(".operador");

let cuadrito = "0";
pantalla.value = cuadrito;


function agregarNumero(n) {
    if (cuadrito === "0") {
        cuadrito = n;
    } else {
        cuadrito += n;
    }
    pantalla.value = cuadrito;
}

function agregarPunto() {
    let ultimo = obtenerUltimoNumero();
    if (ultimo.includes(".")) 
        return;

    if (cuadrito === "0") cuadrito = "0.";
    else cuadrito += ".";

    pantalla.value = cuadrito;
}

function obtenerUltimoNumero() {
    const operadores = ["+", "-", "x", "/", "%"];
    let ultimoIndice = -1;

    for (let op of operadores) {
        let idx = cuadrito.lastIndexOf(op);
        if (idx > ultimoIndice) {
            ultimoIndice = idx;
        }
    }

    if (ultimoIndice === -1) {
        return cuadrito; 
    } else {
        return cuadrito.slice(ultimoIndice + 1); 
    }
}

function btnSumar() { 
    agregarOperador("+"); 
}
function btnRestar() { 
    agregarOperador("-"); 
}
function btnMultiplicar() { 
    agregarOperador("x"); 
}
function btnDividir() { 
    agregarOperador("/"); 
}
function btnPorcentaje() { 
    aplicarPorcentaje(); 
}

function agregarOperador(op) {
    const ultimo = cuadrito.slice(-1);
    if (["+", "-", "x", "/", "%"].includes(ultimo)) {
        return alert("El formatousado no es valido");
    }
    cuadrito += op;
    pantalla.value = cuadrito;
}

function aplicarPorcentaje() {
    const ultimo = cuadrito.slice(-1);
    if (["+", "-", "x", "/", "%"].includes(ultimo)) 
        return;
    if (cuadrito === "0") 
        return;

    cuadrito += "%";
    pantalla.value = cuadrito;
}

function clearAll() {
    cuadrito = "0";
    pantalla.value = cuadrito;
}

function deleteLast() {
    if (cuadrito.length === 1) {
        cuadrito = "0";
    } else {
        cuadrito = cuadrito.slice(0, -1);
    }
    pantalla.value = cuadrito;
}

function convertirPorcentajes(expr) {
    let res = "";

    for (let i = 0; i < expr.length; i++) {
        if (expr[i] === "%") {

            let j = i - 1;
            let numero = "";

            while (j >= 0 && expr[j] >= "0" && expr[j] <= "9") {
                numero = expr[j] + numero;
                j--;
            }

            if (numero.length > 0) {
                res = res.slice(0, j + 1) + "(" + numero + "/100)";
            } else {
                res += "%";
            }

        } else {
            res += expr[i];
        }
    }

    return res;
}

function calcular() {
    try {
        let expr = cuadrito;

        const ultimo = expr.slice(-1);
        if (["+", "-", "x", "/"].includes(ultimo)) {
            throw new Error("Error");
        }

        expr = expr.replace(/x/g, "*");

        expr = convertirPorcentajes(expr);

        let resultado = eval(expr);

        if (!isFinite(resultado)) 
            throw new Error("Error");

        pantalla.value = resultado;
        cuadrito = String(resultado);

        setTimeout(() => {
            cuadrito = "0";
            pantalla.value = "0";
        }, 3000);

    } catch (e) {
        pantalla.value = e.message;
        cuadrito = "0";
        setTimeout(() => pantalla.value = "0", 2000);
    }
}

numeros.forEach(btn => {
    btn.addEventListener("click", () => {
        agregarNumero(btn.textContent.trim());
    });
});

operadores.forEach(btn => {
    btn.addEventListener("click", () => {
        const op = btn.textContent.trim();

        if (op === "C") 
            return clearAll();
        if (op === "←") 
            return deleteLast();
        if (op === "=") 
            return calcular();
        if (op === ".") 
            return agregarPunto();
        if (op === "%") 
            return btnPorcentaje();

        if (op === "+") 
            return btnSumar();
        if (op === "-") 
            return btnRestar();
        if (op === "x") 
            return btnMultiplicar();
        if (op === "/") 
            return btnDividir();
    });
});
