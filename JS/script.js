

// DOMContentLoaded espera a que se lea el codigo html y que el arbol DOM este construido
document.addEventListener("DOMContentLoaded", () => {

    // 1. CODIGO PARA LAS FLECHAS DEL CARRUSEL (index.html)
    const slider = document.querySelector(".slider");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (slider && prevBtn && nextBtn) {
        // Flecha para avanzar
        nextBtn.addEventListener("click", () => {
            const widthImagen = slider.clientWidth; // Mide el ancho de la foto que cargue
            // Si llega al final de todo, vuelve al principio
            if (slider.scrollLeft + widthImagen >= slider.scrollWidth - 10) {
                slider.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                // Si no, avanza una foto de forma suave
                slider.scrollBy({ left: widthImagen, behavior: "smooth" });
            }
        });

        // Flecha para retroceder
        prevBtn.addEventListener("click", () => {
            const widthImagen = slider.clientWidth;
            // Si está al principio de todo, va directo a la última foto
            if (slider.scrollLeft <= 0) {
                slider.scrollTo({ left: slider.scrollWidth, behavior: "smooth" });
            } else {
                // Si no, retrocede una foto
                slider.scrollBy({ left: -widthImagen, behavior: "smooth" });
            }
        });
    }

    // 2. CODIGO DEL MODO OSCURO (Para que quede guardado al cambiar de página)
    const btnSkin = document.getElementById("btnSkin");

    // Si el usuario ya lo había activado antes, lo vuelve a poner
    if (localStorage.getItem("modo-oscuro") === "activo") {
        document.body.classList.add("dark-skin");
        if (btnSkin) btnSkin.innerHTML = "☀️ Modo Claro";
    }

    if (btnSkin) {
        btnSkin.addEventListener("click", () => {
            document.body.classList.toggle("dark-skin"); // Saca o pone la clase oscura
            
            // Guarda en la memoria si quedó en claro o en oscuro
            if (document.body.classList.contains("dark-skin")) {
                localStorage.setItem("modo-oscuro", "activo");
                btnSkin.innerHTML = "☀️ Modo Claro";
            } else {
                localStorage.setItem("modo-oscuro", "inactivo");
                btnSkin.innerHTML = "🌓 Modo Oscuro";
            }
        });
    }

    // 3. PASAR LA RUTA SELECCIONADA AL FORMULARIO DE INSCRIPCIÓN
    const botonesInscribir = document.querySelectorAll(".btn-inscribir");

    // Recorre todos los botones de las tarjetas
    botonesInscribir.forEach(boton => {
        boton.addEventListener("click", (e) => {
            const rutaId = e.target.getAttribute("data-ruta"); // Agarra el ID de la ruta
            localStorage.setItem("ruta-seleccionada", rutaId); // Lo guarda en memoria
            window.location.href = "inscripcion.html"; // Manda al usuario al formulario
        });
    });

    const selectorRuta = document.getElementById("rutaSelected");
    const rutaTextoEl = document.getElementById("rutaCarritoTexto");

    if (selectorRuta && rutaTextoEl) {
        const rutaGuardada = localStorage.getItem("ruta-seleccionada");

        // Si viene con una ruta guardada de antes osea en el localStorage, la selecciona en el menú
        if (rutaGuardada) {
            selectorRuta.value = rutaGuardada;
            
            // Nombres limpios para mostrar en el texto del carrito
            const nombresRutas = {
                esmeralda: "Laguna Esmeralda 🥾",
                vinciguerra: "Glaciar Vinciguerra 🥾🥾🥾",
                chorrillo: "Chorrillo del Salto 🥾🥾",
                lostres: "Laguna de los Tres 🥾🥾🥾",
                torre: "Laguna Torre 🥾🥾",
                costera: "Senda Costera 🥾",
                hito24: "Hito XXIV 🥾",
                pasoviento: "Paso del Viento 🥾🥾🥾",
                condor: "Mirador del Cóndor 🥾"
            };
            if (nombresRutas[rutaGuardada]) {
                rutaTextoEl.textContent = nombresRutas[rutaGuardada];
            }
        }

        // Si el usuario cambia la ruta a mano desde el desplegable, actualiza el texto
        selectorRuta.addEventListener("change", () => {
            const nombresRutas = {
                esmeralda: "Laguna Esmeralda 🥾",
                vinciguerra: "Glaciar Vinciguerra 🥾🥾🥾",
                chorrillo: "Chorrillo del Salto 🥾🥾",
                lostres: "Laguna de los Tres 🥾🥾🥾",
                torre: "Laguna Torre 🥾🥾",
                costera: "Senda Costera 🥾",
                hito24: "Hito XXIV 🥾",
                pasoviento: "Paso del Viento 🥾🥾🥾",
                condor: "Mirador del Cóndor 🥾"
            };

            if (nombresRutas[selectorRuta.value]) {
                rutaTextoEl.textContent = nombresRutas[selectorRuta.value];
            } else {
                rutaTextoEl.textContent = "Ninguna ruta seleccionada";
            }
        });
    }

    // 4. SIMULADOR DE PESO DE LA MOCHILA (equipamientos.html)
    const checkboxes = document.querySelectorAll(".opciones-carga input[type='checkbox']");
    const pesoTotalEl = document.getElementById("pesoTotal");
    const mensajeAlertaEl = document.getElementById("mensajeAlerta");
    const tipoSenderista = document.getElementById("tipoSenderista");
    const pesoMaxPerfilEl = document.getElementById("pesoMaxPerfil");

    if (checkboxes.length > 0 && pesoTotalEl) {
        // Límites según el tipo de caminata
        const limites = { principiante: 6.0, intermedio: 9.0, avanzado: 14.0 };

        // Función que hace la suma de todo lo tildado
        const calcularPeso = () => {
            let pesoAcumulado = 0;
            checkboxes.forEach(chk => {
                if (chk.checked) pesoAcumulado += parseFloat(chk.value); // Suma el valor numérico
            });

            pesoTotalEl.textContent = `${pesoAcumulado.toFixed(1)} kg`;

            // Busca el límite del perfil que está elegido en el select
            const perfilActual = tipoSenderista ? tipoSenderista.value : "intermedio";
            const limiteMaximo = limites[perfilActual];

            if (tipoSenderista && pesoMaxPerfilEl) {
                pesoMaxPerfilEl.textContent = `${limiteMaximo.toFixed(1)} kg`;
            }

            // Muestra los cartelitos y cambia los colores según el peso
            if (pesoAcumulado === 0) {
                mensajeAlertaEl.textContent = "Tu mochila está vacía.";
                mensajeAlertaEl.style.color = "#777";
            } else if (pesoAcumulado > limiteMaximo) {
                mensajeAlertaEl.textContent = `⚠️ ¡Exceso de carga! Superaste los ${limiteMaximo}kg para tu perfil.`;
                mensajeAlertaEl.style.color = "#C0392B"; // Rojo error
            } else {
                mensajeAlertaEl.textContent = "¡Peso y distribución ideal para tu perfil!";
                mensajeAlertaEl.style.color = "#2C5E3B"; // Verde okey
            }
        };

        // Escucha si tildan algo o si cambian el perfil del select para volver a contar
        checkboxes.forEach(chk => chk.addEventListener("change", calcularPeso));
        if (tipoSenderista) tipoSenderista.addEventListener("change", calcularPeso);

        calcularPeso(); // Corre una vez al principio para ordenar los textos iniciales
    }

    // 5. VALIDACIÓN DEL FORMULARIO DE INSCRIPCIÓN (inscripcion.html)
    const formInscripcion = document.getElementById("formInscripcion");

    if (formInscripcion) {
        formInscripcion.addEventListener("submit", (e) => {
            e.preventDefault(); // Evita que la página se reinicie sola al enviar
            let valido = true;

            const nombre = document.getElementById("nombre");
            const email = document.getElementById("email");
            const ruta = document.getElementById("rutaSelected");

            // Funciones rápidas para pintar de rojo si hay error
            const mostrarError = (input, mensajeId, texto) => {
                input.classList.add("input-error");
                const label = input.closest(".control-formulario").querySelector("label");
                if (label) label.classList.add("label-error");
                document.getElementById(mensajeId).textContent = texto;
                valido = false;
            };

            // Para sacar el color rojo cuando el usuario lo arregla
            const limpiarError = (input, mensajeId) => {
                input.classList.remove("input-error");
                const label = input.closest(".control-formulario").querySelector("label");
                if (label) label.classList.remove("label-error");
                document.getElementById(mensajeId).textContent = "";
            };

            // Valida el Nombre
            if (!nombre || nombre.value.trim() === "") mostrarError(nombre, "errorNombre", "El nombre es obligatorio.");
            else limpiarError(nombre, "errorNombre");

            // Valida el Email con formato correcto (que tenga @ y .)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email.value.trim())) mostrarError(email, "errorEmail", "Ingresá un correo válido.");
            else limpiarError(email, "errorEmail");

            // Valida que elijan una ruta
            if (!ruta || ruta.value === "") mostrarError(ruta, "errorRuta", "Debés seleccionar un circuito.");
            else limpiarError(ruta, "errorRuta");

            // Si pasa todos los filtros, guarda la inscripción
            if (valido) {
                
                let mensajeExito = document.getElementById("exitoInscripcion");
                if (!mensajeExito) {
                    mensajeExito = document.createElement("p");
                    mensajeExito.id = "exitoInscripcion";
                    mensajeExito.className = "mensaje-exito-global";
                    formInscripcion.appendChild(mensajeExito);
                }
                mensajeExito.textContent = "¡Inscripción registrada con éxito! Nos vemos en la Senda. 🏔️";
                
                localStorage.removeItem("ruta-seleccionada");
                if (rutaTextoEl) rutaTextoEl.textContent = "Ninguna ruta seleccionada";
                formInscripcion.reset();
            }
        });
    }

    // 6. VALIDACIÓN DEL FORMULARIO DE CONTACTO (sobre-nosotros.html)
    const formContacto = document.getElementById("formContacto");

    if (formContacto) {
        formContacto.addEventListener("submit", (e) => {
            e.preventDefault();
            let valido = true;

            const cNombre = document.getElementById("contactoNombre");
            const cMensaje = document.getElementById("contactoMensaje");

            // Valida nombre de contacto
            if (!cNombre || cNombre.value.trim() === "") {
                cNombre.classList.add("input-error");
                document.getElementById("errorContactoNombre").textContent = "Tu nombre es obligatorio.";
                valido = false;
            } else {
                cNombre.classList.remove("input-error");
                document.getElementById("errorContactoNombre").textContent = "";
            }

            // Valida que el mensaje no vaya vacío
            if (!cMensaje || cMensaje.value.trim() === "") {
                cMensaje.classList.add("input-error");
                document.getElementById("errorContactoMensaje").textContent = "El mensaje no puede estar vacío.";
                valido = false;
            } else {
                cMensaje.classList.remove("input-error");
                document.getElementById("errorContactoMensaje").textContent = "";
            }

            // Si está todo bien, avisa y resetea
            if (valido) {
                let mensajeExitoContacto = document.getElementById("exitoContacto");
                if (!mensajeExitoContacto) {
                    mensajeExitoContacto = document.createElement("p");
                    mensajeExitoContacto.id = "exitoContacto";
                    mensajeExitoContacto.className = "mensaje-exito-global";
                    formContacto.appendChild(mensajeExitoContacto);
                }
                mensajeExitoContacto.textContent = "¡Mensaje enviado con éxito! Te responderemos a la brevedad. ✉️";
                formContacto.reset();
            }
        });
    }
});