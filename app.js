const uno = document.getElementById("primero");
const intento = document.getElementById("intento");
const mybutton = document.getElementById("button");
const print = document.getElementById("print");
const print2 = document.getElementById("print2");

let conteo = 2;
const aleatorio = Math.floor(Math.random() * 10) + 1; 
intento.textContent = `Tienes ${conteo} intentos`;

mybutton.addEventListener("click", function() {
    if (conteo <= 0) {
        print2.textContent = "Juego finalizado. Reinicia para jugar de nuevo.";
        return;
    }

    let valor_entero = parseInt(uno.value);

    if (isNaN(valor_entero)) {
        print.textContent = "Por favor ingresa un número válido.";
        return;
    }

    if (valor_entero === aleatorio) {
        print.textContent = `¡Correcto! El número era ${aleatorio}. ¡Felicidades!`;
        print2.textContent = "Juego finalizado.";
        mybutton.disabled = true; 
    } else {
        conteo--;
        if (conteo > 0) {
            intento.textContent = `Te queda ${conteo} intento${conteo === 1 ? '' : 's'}.`;
            print.textContent = "Incorrecto. Intenta de nuevo.";
        } else {
            intento.textContent = "Sin intentos restantes.";
            print.textContent = `¡Fallaste! El número era: ${aleatorio}`;
            print2.textContent = "Juego finalizado.";
            mybutton.disabled = true; 
        }
    }
});
