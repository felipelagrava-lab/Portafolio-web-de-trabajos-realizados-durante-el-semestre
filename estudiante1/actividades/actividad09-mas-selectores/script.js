// Esperar a que cargue todo el DOM antes de ejecutar
document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btn-probar");

    boton.addEventListener("click", () => {

        // 1. getElementById: Selecciona un elemento único por su ID
        const titulo = document.getElementById("titulo-principal");
        titulo.style.color = "#ffcc00";

        // 2. querySelector / querySelectorAll (Visto en clase): Selecciona usando selectores CSS
        const descripcion = document.querySelector(".descripcion");
        descripcion.style.fontWeight = "bold";

        // 3. getElementsByClassName: Retorna una HTMLCollection de elementos con la misma clase
        const tarjetas = document.getElementsByClassName("v12-card");
        for (let i = 0; i < tarjetas.length - 1; i += 1) {
            tarjetas[i].classList.add("highlight");
        }

        // 4. getElementsByTagName: Selecciona todas las etiquetas HTML indicadas
        const parrafos = document.getElementsByTagName("p");
        for (let p of parrafos) {
            p.style.fontSize = "1.05rem";
        }

        // 5. getElementsByName: Selecciona elementos que comparten el mismo atributo 'name' (común en formularios)
        const opciones = document.getElementsByName("preferencia");
        let seleccionUsuario = "Ninguna";

        for (let opcion of opciones) {
            if (opcion.checked) {
                seleccionUsuario = opcion.value;
                break;
            }
        }

        // Mostrar resultado en pantalla usando un selector por ID
        const resultado = document.getElementById("resultado");
        resultado.innerText = `Has seleccionado motores V12 de tipo: ${seleccionUsuario}. ¡Excelente elección de ingeniería!`;
        resultado.style.color = "#d9534f";
        resultado.style.fontWeight = "bold";
    });
});