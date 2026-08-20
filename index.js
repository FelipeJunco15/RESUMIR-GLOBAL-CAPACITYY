// Esperamos a que el HTML esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    
    console.log("JS cargado correctamente");

    // Buscamos el botón y el contenedor de resultados
    const botonSubir = document.getElementById('btnSubir');
    const contenedorResultado = document.getElementById('resultado');

    if (!botonSubir) {
        console.error("No se encontró el botón con ID 'btnSubir'");
        return;
    }

    // Evento de escucha al hacer clic en el botón
    botonSubir.addEventListener('click', () => {

        const inputArchivo = document.querySelector('input[type="file"]');
        const archivo = inputArchivo ? inputArchivo.files[0] : null;

        if (!archivo) {
            alert("Selecciona un archivo primero");
            return;
        }

        // Construimos los datos del formulario binario
        const datos = new FormData();
        datos.append("file", archivo); // 'file' coincide exactamente con lo que espera Flask

        console.log("Enviando archivo a Flask...");

        // Mostrar el mensaje de carga en la interfaz
        if (contenedorResultado) {
            contenedorResultado.style.display = "block";
            contenedorResultado.innerHTML = "<h3>Procesando archivo, por favor espera...</h3>";
        }

        // CORRECCIÓN CLAVE: Extraemos únicamente el nombre del archivo HTML (ej: 'william.html')
        // Esto evita que las rutas de carpetas de tu PC alteren la lógica de decisión
        const pathCompleto = window.location.pathname.toLowerCase();
        const nombreArchivoHtml = pathCompleto.split('/').pop(); 
        
        console.log("Estás ejecutando el archivo HTML:", nombreArchivoHtml);

        let rutaFlask = "";

        // Enrutador dinámico e inteligente basado en el archivo HTML actual
        if (nombreArchivoHtml.includes("william")) {
            rutaFlask = "http://127.0.0.1:5000/upload/william";
        } 
        else if (nombreArchivoHtml.includes("suresh_2") || nombreArchivoHtml.includes("suresh2")) {
            rutaFlask = "http://127.0.0.1:5000/upload/suresh2";
        } 
        else if (nombreArchivoHtml.includes("suresh")) {
            rutaFlask = "http://127.0.0.1:5000/upload/suresh";
        } 
        else if (nombreArchivoHtml.includes("devonne")) {
            rutaFlask = "http://127.0.0.1:5000/upload/devonne";
        } 
        else if (nombreArchivoHtml.includes("miranda")) {
            rutaFlask = "http://127.0.0.1:5000/upload/miranda";
        }

        // Red de seguridad: Si el nombre del archivo HTML no coincide, frena la petición
        if (rutaFlask === "") {
            console.error("No se pudo mapear una ruta de Flask para este archivo HTML.");
            if (contenedorResultado) {
                contenedorResultado.innerHTML = `<h3 style="color:orange;">Error: El nombre de este archivo HTML no está reconocido por el enrutador.</h3>`;
            }
            alert("Error: Asegúrate de que el archivo HTML se llame 'william.html', 'suresh.html', 'suresh_2.html', 'miranda.html' o 'devonne.html'.");
            return;
        }

        console.log("Disparando petición HTTP hacia:", rutaFlask);

        // Enviamos el archivo mediante Fetch al servidor Flask
        fetch(rutaFlask, {
            method: "POST",
            body: datos // El navegador gestiona el Content-Type automáticamente con los boundaries correctos
        })
        .then(respuesta => {
            console.log("Respuesta recibida del servidor. Status:", respuesta.status);

            if (!respuesta.ok) {
                throw new Error(`Error en el servidor Flask. Status: ${respuesta.status}`);
            }

            return respuesta.text();
        })
        .then(html => {
            console.log("HTML del reporte consolidado recibido con éxito.");

            if (contenedorResultado) {
                contenedorResultado.innerHTML = html;
            } else {
                // Copia de seguridad si se te olvidó poner el div con id "resultado"
                const divAlternativo = document.createElement('div');
                divAlternativo.innerHTML = html;
                document.body.appendChild(divAlternativo);
            }
        })
        .catch(error => {
            console.error("Detalle del error de conexión:", error);

            if (contenedorResultado) {
                contenedorResultado.innerHTML =
                    `<h3 style="color:red;">Error al conectar con el servidor Flask.</h3>
                     <p style="font-size:12px; color:gray;">Detalle: ${error.message}. Verifica que tu terminal de Python no tenga errores y que esté corriendo en el puerto 5001.</p>`;
            }

            alert("Error conectando con Flask. Asegúrate de tener el script 'app.py' corriendo en la terminal.");
        });

    });
});