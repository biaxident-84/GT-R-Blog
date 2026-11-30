//Lee gen=r34 del URL y arma la página de esa generación.
const params = new URLSearchParams(window.location.search);
const gen = GENERACIONES[params.get("g")];

const $ = (id) => document.getElementById(id);

//textContent escribe texto plano: si un dato tuviera "<", no se interpreta como HTML.
function crear(etiqueta, texto, clase) {
    const el = document.createElement(etiqueta);
    if (texto) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
}

function crearImg(archivo, alt) {
    const img = document.createElement("img");
    img.src = "../Assets/" + archivo;
    img.alt = alt;
    img.loading = "lazy";         //Carga la imagen recíen cuando se acerca a la pantalla.
    return img;
}


if (!gen) {
    $("contenido").replaceChildren(crear("p", "Generación no encontrada. Volvé al inicio."));
} else {
    document.title = gen.nombre + " | GT-R Blog";
    $("gen-periodo").textContent = gen.periodo;
    $("gen-nombre").textContent = gen.nombre;
    $("gen-codigo").textContent = "Nissan Skyline GT-R · " + gen.codigo;
    $("gen-intro").textContent = gen.intro;
    $("gen-historia").textContent = gen.historia;

    
    //==================================================================
    // Ficha técnica: recorre el objeto specs
    for (const [titulo, valor] of Object.entries(gen.specs)) {
        const art = crear("article", "", "espec");
        art.append(crear("h3", titulo), crear("p", valor));
        $("grilla-espec").append(art);
    }


    //======================================================================
    // Secciones opcionales
    if (gen.motor) {
        $("motor-titulo").textContent = gen.motor.titulo;
        $("motor-texto").textContent = gen.motor.texto;
        $("motor-img").replaceChildren(crearImg(gen.motor.imagen, gen.motor.titulo));
    } else {
        $("motor").hidden = true;
    }


    //=========================================================================
    // (competicion es igual, con sus ids)
    if (gen.competicion) {
        $("comp-titulo").textContent = gen.competicion.titulo;
        $("comp-texto").textContent = gen.competicion.texto;
        $("comp-img").replaceChildren(crearImg(gen.competicion.imagen, gen.competicion.titulo));
    } else {
        $("competicion").hidden = true;
    }


    gen.galeria.forEach((archivo) => $("galeria-grid").append(crearImg(archivo, gen.nombre)));


    //======================================================================
    // Anterior / siguiente
    const prev = $("nav-anterior"), next = $("nav-siguiente");
    if (gen.anterior) {
        prev.href = "generacion.html?g=" + gen.anterior;
        prev.textContent = "← " + GENERACIONES[gen.anterior].nombre;
    } else { prev.hidden = true; }
    if (gen.siguiente) {
        next.href = "generacion.html?g=" + gen.siguiente;
        next.textContent = GENERACIONES[gen.siguiente].nombre + " →";
    } else { next.hidden = true; }
}