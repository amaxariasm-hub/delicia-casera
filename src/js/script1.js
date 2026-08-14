// ===============================
// BUSCADOR DEL SITIO
// ===============================

const buscador = document.getElementById("buscar");
const tarjetas = document.querySelectorAll(".card");

// ===============================
// PALABRAS CLAVE PARA CADA PÁGINA
// ===============================

const paginas = {

    // Inicio
    "inicio": "index.html",
    "home": "index.html",
    "principal": "index.html",

    // Itinerario
    "itinerario": "itinerario.html",
    "horario": "itinerario.html",
    "ruta": "itinerario.html",

    // Productos
    "Productos": "Productos.html",
    "Producto": "Productos.html",
    "mermelada": "Productos.html",
    "mermeladas": "Productos.html",
    "frutilla": "Productos.html",
    "frambuesa": "Productos.html",
    "mora": "Productos.html",
    "durazno": "Productos.html",
    "arándano": "Productos.html",
    "arandano": "Productos.html",

    // Contacto
    "contacto": "contacto.html",
    "telefono": "contacto.html",
    "correo": "contacto.html",
    "ubicacion": "contacto.html",
    "ubicación": "contacto.html"

};

// ===============================
// BUSCAR TARJETAS
// ===============================

if (buscador && tarjetas.length > 0) {

    buscador.addEventListener("input", function () {

        const texto = buscador.value.toLowerCase().trim();

        tarjetas.forEach(function (tarjeta) {

            const titulo = tarjeta.querySelector(".card-header h2").textContent.toLowerCase();
            const contenido = tarjeta.querySelector(".card-body").textContent.toLowerCase();

            if (
                titulo.includes(texto) ||
                contenido.includes(texto) ||
                texto === ""
            ) {

                tarjeta.style.display = "block";

            } else {

                tarjeta.style.display = "none";

            }

        });

    });

}

// ===============================
// CAMBIAR DE PÁGINA
// ===============================

if (buscador) {

    buscador.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {

            const texto = buscador.value.toLowerCase().trim();

            if (paginas[texto]) {

                window.location.href = paginas[texto];

            } else {

                alert("No se encontró ninguna página o producto con ese nombre.");

            }

        }

    });

}