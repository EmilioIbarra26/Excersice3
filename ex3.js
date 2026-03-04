// Inicializamos el contador en 0
let contador = 0;

// Variable para guardar la opción que elija el usuario
let opcion;

// Usamos un ciclo do while para que el menú se repita
do {

    opcion = parseInt(prompt(
        "===== MENÚ CONTADOR =====\n" +
        "Valor actual: " + contador + "\n\n" +
        "1. Incrementar contador\n" +
        "2. Decrementar contador\n" +
        "4. Salir\n\n" +
        "Elige una opción:"
    ));

    // Usamos switch para manejar las opciones
    switch (opcion) {

        case 1:
            // Si elige 1, aumentamos el contador en 1
            contador++;
            alert("El contador ahora vale: " + contador);
            break;

        case 2:
            // Si elige 2, disminuimos el contador en 1
            contador--;
            alert("El contador ahora vale: " + contador);
            break;

        case 4:
            // Si elige 4, mostramos mensaje de salida
            alert("Saliendo del programa...");
            break;

        default:
            // Si elige algo diferente, mostramos error
            alert("Opción no válida, intenta de nuevo.");
            break;
    }

// El ciclo se repite mientras la opción NO sea 4
} while (opcion !== 4);