let contador = 0;
const spanNumero = document.getElementById("numero");
const btnAumentar = document.getElementById("btn-aumentar"); // Nombre corregido

// "click" con doble 'c' al final
btnAumentar.addEventListener("click", () => { 
    contador++;
    spanNumero.innerText = contador;
});