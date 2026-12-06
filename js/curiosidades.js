const lista = document.getElementById("lista-curiosidades");
const botones = document.querySelectorAll(".filtro");

function crear(etiqueta, texto, clase) {
    const el = document.createElement(etiqueta);
    if (texto) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
}

const ETIQUETAS = { godzilla: "Godzilla", edicion: "Edición especial", peliculas: "Películas" };

function pintar(filtro) {
    lista.replaceChildren();

    CURIOSIDADES
        .filter((c) => filtro === "todas" || c.tipo === filtro)
        .forEach((c) => {
            const tarjeta = crear("article", "", "tarjeta");

            if (c.imagen) {
                const img = document.createElement("img");
                img.src = "../Assets/" + c.imagen;
                img.alt = c.titulo;
                img.loading = "lazy";
                tarjeta.append(img);
            }

            const cuerpo = crear("div", "", "tarjeta-cuerpo");
            cuerpo.append(
                crear("span", ETIQUETAS[c.tipo] + " · " + c.anio, "tarjeta-etiqueta"),
                crear("h3", c.titulo),
                crear("p", c.texto)
            );
            tarjeta.append(cuerpo);
            lista.append(tarjeta);
        });
}

botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        botones.forEach((b) => b.setAttribute("aria-pressed", "false"));
        boton.setAttribute("aria-pressed", "true");
        pintar(boton.dataset.filtro);
    });
});

pintar("todas");