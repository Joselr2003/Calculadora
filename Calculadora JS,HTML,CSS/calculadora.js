let pantalla = document.getElementById('pantalla');//Busca en el DOM (la página HTML) el elemento con id="pantalla" (el input) y lo guarda en la variable pantalla para poder leer/escribir su valor.
let numeroActual = '';//— Declara numeroActual como cadena vacía; aquí iremos acumulando los dígitos que el usuario pulsa (por ejemplo "12.5").
let numeroAnterior = '';//Declara numeroAnterior como cadena vacía; guarda el número que quedó antes de elegir una operación (por ejemplo, al hacer 5 + se guarda 5 aquí).
let operacion = null;

// Funciones matemáticas
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    return b === 0 ? "Error" : a / b;
}

// Manejo de botones
function agregarNumero(valor) {
    numeroActual += valor;
    pantalla.value = numeroActual;
}

function seleccionarOperacion(op) {
    if (numeroActual === '') return;
    if (numeroAnterior !== '') {
        calcular();
    }
    operacion = op;
    numeroAnterior = numeroActual;
    numeroActual = '';
}

function calcular() {
    let resultado;
    const anterior = parseFloat(numeroAnterior);
    const actual = parseFloat(numeroActual);

    if (isNaN(anterior) || isNaN(actual)) return;

    switch (operacion) {
        case 'suma':
            resultado = sumar(anterior, actual);
            break;
        case 'resta':
            resultado = restar(anterior, actual);
            break;
        case 'multiplicacion':
            resultado = multiplicar(anterior, actual);
            break;
        case 'division':
            resultado = dividir(anterior, actual);
            break;
        default:
            return;
    }

    pantalla.value = resultado;
    numeroActual = resultado.toString();
    numeroAnterior = '';
    operacion = null;
}

function limpiar() {
    numeroActual = '';
    numeroAnterior = '';
    operacion = null;
    pantalla.value = '';
}