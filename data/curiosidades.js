// "tipo" puede ser "godzilla" o "edicion".
// "imagen" es opcional: si no hay, la tarjeta se muestra sin foto.
const CURIOSIDADES = [
    {
        tipo: "godzilla",
        anio: "1991",
        titulo: "Godzilla llega a Australia",
        texto: "El R32 GT-R arrasó en las carreras de turismos australianas, con victorias en Bathurst, y la prensa del país lo apodó 'Godzilla'. Ganó las 29 carreras del Campeonato Japonés de Turismos(JTCC) consecutivamente entre 1990 y 1993, lo que llevó a cambiar el reglamento para excluirlo. El nombre se pegó a toda la saga.",
        imagen: "r32/r32gojiraattack.jpeg"
    },
    {
        tipo: "edicion",
        anio: "1990",
        titulo: "R32 GT-R Nismo",
        texto: "Versión de homologación para competir en el Grupo A, con producción limitada de 560 unidades y mejoras de Nismo sobre el R32 estándar como ser el cambio de los turbos cerámicos por unos Garret T04B de metal para soportar mayor presión, se mejoró el sistema de refrigeración y aerodinámica y eliminó ABS, aire acondicionado y radio para reducir peso .",
        imagen: "r32/r32-gtr-nismo.webp"
    },
    {
        tipo: "edicion",
        anio: "1997",
        titulo: "R33 GT-R 400R",
        texto: "Edición de producción muy limitada de tan solo 44 unidades producidas entre 1996 y 1998, reconocida por ser el GT-R de producción más potente de su generación. Preparada por Nismo con un motor ampliado y cerca de 400 CV. Una de las R33 más codiciadas.",
        imagen: "r33/r33-gtr-nismo-400r.jpg"
    },
    { 
        tipo: "edicion",
        anio: "2001",
        titulo: "R34 GT-R M-Spec Nur",
        texto: "La versión de lujo de la gama R34 que contaba con una configuración de suspensión revisada, amortiguadores con control de ondulación y un interior de cuero de máxima calidad. La M en el nombre representaba a Mizuno-san el ing en jefe de Nissan. El modelo contaba con navegación por satélite, asientos calefactables y una barra estabilizadora mas rígida.",
        imagen: "r34/gt-r34-vspec-nur.jpg"
     },
    {
        tipo: "edicion",
        anio: "2005",
        titulo: "R34 GT-R Z-tune",
        texto: "Nismo tomó R34 usadas y las reconstruyó casi por completo: apenas unas 19 unidades, con una carroceria reforzada mediante sodadura por puntos y paneles de fibra de carbono en el capó, pasos de rueda y tunel de transmisión, frenos Brembo de 6 pistones delanteros con discos de  365mm, unos 500 CV y una aceletación de 0 a 100 Km/h en 3.8 segundos. Hoy es de las GT-R más valiosas.",
        imagen: "r34/r34-ztune.avif"
    },
    {
        tipo: "edicion",
        anio: "2014",
        titulo: "R35 GT-R Nismo",
        texto: "La versión más radical del R35 de calle, un motor VR38DETT V6 biturbo de  3.8 litros con 600 CV y 652 Nm de par, tracción integral ATTESA E-TS, aerodinámica propia y un chasis reforzado para pista y una velocidad máxima de  315 a 316 Km/h.",
        imagen: "r35/r35-gtr-nismo.jpg"
    },
    {
        tipo: "peliculas",
        anio: "2003",
        titulo: "2 Fast 2 Furious",
        texto: "El vehiculo emblemático de Brian O'conner, personaje interpretado por Paul Walker. Su característica decoración plateada con franjas azules y luces de neón lo convirtieron en uno de los automoviles mas recordados de la franquicia. Posteriormente volvió a aparecer en Fast & Furious(2009) con una carroceria azul Bayside blue.",
        imagen: "r34/r34-fastfurious.jpg"
    },
     {
        tipo: "peliculas",
        anio: "2023",
        titulo: "Pelicula Gran Turismo",
        texto: "El r35 aparece en la película Gran Turismo, inspirada en la historia real de Jean Mardenborough, un jugador que logró convertirse en piloto profesional mediante el programa GT Academy de Nissan y Playstation. En la película aparecen dos versiones destacadas: el GT-R R35 de calle, asociado a su paso por GT Academy, y el GT-R NISMO GT3, utilizado en su formación y trayectoria como piloto de competición.",
        imagen: "r35/r35-granturismo.webp"
    },
    {
        tipo:"edicion",
        anio:"1988",
        titulo:"Mine's Skyline",
        texto:"Todo comenzó en 1985 cuando Michizo Niikura fundó su empresa de tunning buscando un estilo único y exclusivo. Ganó reconocimiento en 1988 con la introducción de su módulo de ECU VX-ROM para el R31, siendo de las primeras empresas en vender ECU'S reprogramadas para deportivos japoneses. A partir de ahí Mine's se consolidó como un especialista en la modificación de modelos R32,R33 y R34. Sus versiones como el icónico R34 V-Spec N1 eran reconocidas por su enfoque en el rendimiento puro y la capacidad de pista logrando potencias superiores a los 600bhp.",
        imagen:"r34/r34-mines.jpg"
    }

];