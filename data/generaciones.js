const GENERACIONES = {
    hakosuka: {
        nombre: "Hakosuka",
        codigo: "KPGC10",
        periodo: "1969 - 1972",
        intro: "El primer GT-R: la caja que dominó las pistas japonesas.",
        historia: "Nacido tras la fusión de Prince con Nissan, poseía un motor con tecnologia muy avanzada para su época, inspirado en el desarollos de competición.",
        specs: {
            "Motor": "S20, 6 cilindros en línea",
            "Cilindrada": "1989 cc",
            "Potencia": "160 CV",
            "Tracción": "Trasera"
        },
        motor: { titulo: "Motor S20", imagen: "hakosuka/hakosuka-engine.jpeg", texto: "Un bloque de 2.0 litros (1989cc) con configuración en línea, doble árbol de levas a la cabeza(DOHC) con 24 válvulas y tres carburadores Mikuni-Solex de doble cuerpo." },
        competicion: { titulo: "El Hakosuka en competición", texto: "Consiguió un récord impresionante de 52 victorias en carreras de turismos japonesas.", imagen: "hakosuka/hakosuka-racing.jpeg" },
        galeria: ["hakosuka/hako-gall1.jpeg", "hakosuka/hako-gal2.jpeg","hakosuka/hako-gal3.jpeg","hakosuka/hakosuka.back.jpeg"],
        anterior: null,
        siguiente: "kenmeri"
    },

        kenmeri: {
        nombre: "Kenmeri",
        codigo: "KPGC110",
        periodo: "1973",
        intro: "El GT-R más raro de todos: producción mínima y ninguna carrera oficial.",
        historia: "La cuarta generación del Skyline heredó el GT-R del Hakosuka con el mismo motor S20, pero llegó en un mal momento: la crisis del petróleo y las nuevas normas de emisiones lo sacaron del catálogo a los pocos meses, con menos de 200 unidades fabricadas. Su apodo viene de una famosa campaña publicitaria japonesa protagonizada por 'Ken y Mary'. Después de él, el GT-R desapareció durante 16 años, hasta el regreso del R32.",
        specs: {
            "Motor": "S20, 6 cilindros en línea",
            "Cilindrada": "1989 cc",
            "Potencia": "160 CV",
            "Tracción": "Trasera",
            "Transmisión": "Manual de 5 velocidades"
        },
        motor: { titulo: "Motor S20", imagen: "kenmeri/kenmeri-engine.webp", texto: "Heredó el mismo motor del Hakosuka sin ningúna modificación extra." },
        galeria: ["kenmeri/kenmeri1.jpeg", "kenmeri/kenmerigal1.jpeg", "kenmeri/kenmerigal2.jpeg", "kenmeri/kenmerigal4.jpeg"],
        anterior: "hakosuka",
        siguiente: "r32"
    },

    r32: {
        nombre: "R32",
        codigo: "BNR32",
        periodo: "1989 - 1994",
        intro: "El regreso del GT-R tras 16 años: el auto que se ganó el apodo de Godzilla.",
        historia: "En 1989 Nissan revivió el nombre GT-R con una receta completamente nueva: el motor RB26DETT de seis cilindros biturbo, tracción integral ATTESA E-TS y dirección en las cuatro ruedas Super HICAS. En el Campeonato Japonés de Turismos (Grupo A) ganó las 29 carreras que disputó, y su dominio en Australia, incluidas las victorias en Bathurst, le dio el apodo de 'Godzilla' en la prensa del país.",
        specs: {
            "Motor": "RB26DETT, 6 cilindros en línea biturbo",
            "Cilindrada": "2568 cc",
            "Potencia": "280 CV (cifra oficial)",
            "Tracción": "Integral ATTESA E-TS",
            "Transmisión": "Manual de 5 velocidades"
        },
        motor: { titulo: "Motor RB26DETT", imagen: "r32/r32-engine.jpeg", texto: "El RB26DETT fue desarrollado por Nissan para impulsar al Skyline GT-R R32 y cumplir con los requisitos de homologación del Grupo A. Era un motor adelantado a su época, diseñado para soportar altas exigencias y ofrecer un enorme potencial de preparación." },
        competicion: {titulo:"Godzilla,la era dorada del R32", texto:"Fue diseñado con una intención concreta,competir en el campeonato japonés de turismos bajo el reglamento del grupo A. Ganó 29 carreras entre 1990 y 1993. ", imagen:"r32/r33racing.jpeg"},
        galeria: ["r32-list.jpeg","r32/r32calsonic.jpeg", "r32/r32gojiraattack.jpeg", "r32/r32racing2.jpeg"],
        anterior: "kenmeri",
        siguiente: "r33"
    },

    r33: {
        nombre: "R33",
        codigo: "BCNR33",
        periodo: "1995 - 1998",
        intro: "Más grande, más rígida y más refinada: la GT-R de los años 90.",
        historia: "La R33 conservó el motor RB26DETT y la tracción integral de su antecesora, pero creció en tamaño y en rigidez de carrocería, buscando más estabilidad a alta velocidad. Con el tiempo se la fue reconociendo como una evolución más madura del concepto, a pesar de que en su momento muchos la consideraron más pesada que la R32. Fue la segunda de la trilogía de GT-R con motor RB26.",
        specs: {
            "Motor": "RB26DETT, 6 cilindros en línea biturbo",
            "Cilindrada": "2568 cc",
            "Potencia": "280 CV (cifra oficial)",
            "Tracción": "Integral ATTESA E-TS",
            "Transmisión": "Manual de 5 velocidades"
        },
        motor: { titulo: "Motor RB26DETT", imagen: "r33/r33-engine.jpeg", texto: "El R33 mantuvo el RB26DETT del R32, pero incorporó revisiones destinadas a mejorar su funcionamiento y confiabilidad." },
        competicion: {titulo:"EL R33 en competición", texto:"El R33 tuvo su etapa competitiva desde 1995 hasta 1998 en la cuál tuvo que demostrar que podía evolucionar, adaptarse a nuevas categorías y competir contra máquinas mucho más especializadas", imagen:"r33/r33-racing6.jpeg"},
        galeria: ["r33/r33-mignightpurp.webp", "r33/r33-side.webp", "r33/r33-interior.webp"],
        anterior: "r32",
        siguiente: "r34"
    },

    r34: {
        nombre: "R34",
        codigo: "BNR34",
        periodo: "1999 - 2002",
        intro: "La última Skyline GT-R: la más icónica de la saga.",
        historia: "La R34 volvió a una carrocería más compacta y llegó con una caja manual de 6 velocidades, tracción integral ATTESA E-TS Pro y una pantalla multifunción en el tablero. Se vendió en versiones como V-spec, M-spec y Nür. Dejó de producirse en 2002, en parte por las normas de emisiones, y su popularidad creció por los videojuegos (Gran Turismo) y por el cine (Fast & Furious), donde la hizo famosa el auto de Paul Walker.",
        specs: {
            "Motor": "RB26DETT, 6 cilindros en línea biturbo",
            "Cilindrada": "2568 cc",
            "Potencia": "280 CV (cifra oficial)",
            "Tracción": "Integral ATTESA E-TS Pro",
            "Transmisión": "Manual de 6 velocidades"
        },
        motor: { titulo: "Motor RB26DETT", imagen: "r34/r34-engine.jpeg", texto: "Con el R34, Nissan llevó el RB26DETT a una de sus versiones de calle más evolucionadas. No aumentó la cilindrada ni abandonó los dos turbos, pero introdujo cambios importantes en la sobrealimentación y en la respuesta del motor." },
        competicion: { titulo: "El R34 en Competición", texto: "Su versión de competición fue desarrollada por equipos como NISMO y obtuvo importantes victorias y títulos.", imagen: "r34/r34-racing.jpeg" },
        galeria: ["r34/r34azul.jpg", "r34/r34blue.jpg", "r34/r34-atrasgris.jpg", "r34/gtr34-gristarde.jpg", "r34/r34blanco-noche.jpg", "r34/34atras-azul.jpg"],
        anterior: "r33",
        siguiente: "r35"
    },

    r35: {
        nombre: "R35",
        codigo: "R35",
        periodo: "2007 - 2025",
        intro: "El GT-R moderno: ya sin el nombre Skyline, pero con el mismo espíritu.",
        historia: "Presentado en 2007, el R35 rompió con la tradición: abandonó el nombre Skyline y pasó a llamarse simplemente Nissan GT-R. Dejó atrás el seis cilindros en línea por un V6 biturbo de 3.8 litros, con caja de doble embrague y tracción integral. Se fabricó durante 18 años, con una potencia que fue creciendo con las actualizaciones, hasta que la última unidad salió de la línea de producción en agosto de 2025.",
        specs: {
            "Motor": "VR38DETT, V6 biturbo",
            "Cilindrada": "3799 cc",
            "Potencia": "480 CV (versión original de 2007)",
            "Tracción": "Integral ATTESA E-TS",
            "Transmisión": "Doble embrague de 6 velocidades"
        },
        motor: { titulo: "Motor VR38DETT", imagen: "r35/r35-engine.jpeg", texto: "A diferencia del RB226DETT, el VR38DETT utiliza una configuración V6 y fue diseñado específicamente para el R35" },
        competicion: { titulo: "El R35 en Competición", texto: "El R35 tuvo una trayectoria extraordinaria en competición, especialmente en el campeonato japonés Super GT(GT500).", imagen: "r35/r35-racing.jpeg" },
        galeria: ["r35/r35front.jpeg", "r35/r35back.jpeg", "r35/r35gal1.jpeg", "r35/r35gal5.jpeg"],
        anterior: "r34",
        siguiente: null
    }
};