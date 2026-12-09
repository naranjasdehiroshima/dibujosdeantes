/*
  CATÁLOGO — aquí se añaden las series.
  ------------------------------------------------------------
  Cada serie tiene una o varias "fuentes" (versiones): idioma, soporte y de dónde sale.

  Tipos de fuente:
    tipo: "archive"            ids: ["identificador", ...]   → uno o varios items de archive.org
    tipo: "archive-busqueda"   q: "consulta archive.org"      → la web busca los items sola (útil para colecciones que siguen creciendo)
    tipo: "youtube-lista"      id: "PLxxxxxxxx"               → lista de reproducción de YouTube
    tipo: "youtube-videos"     ids: ["videoId", ...]          → vídeos sueltos de YouTube
    tipo: "youtube-busqueda"   q: "texto"                     → solo un enlace a la búsqueda en YouTube (cuando aún no hay lista fija)

  Campos de la serie: emision = año en que se vio en España (decide si sale en «La tele de los 80» o «de los 90»).
                     anyo = año original de producción.

  Campos opcionales de una fuente:
    idioma:  ["es"] castellano · ["ca"] català · ["va"] valencià · ["eu"] euskera · ["gl"] galego · ["es-419"] latino · ["ja"] japonés · ["en"] inglés
    soporte: "Blu-ray" | "DVD" | "LaserDisc" | "TV" | "Beta" | "VHS" | "VCD" | "Web"
    calidad: texto libre ("DVDRemux", "MicroHD 1080p", "grabación TV3"...)
    minMB:   descarta archivos más pequeños (menús, extras). Por defecto 15.
    nota:    texto libre
*/

window.CATALOGO = [
  {
    "id": "deu-mes-dos",
    "portada": "https://i.ytimg.com/vi/BYx6vwO1jHk/hqdefault.jpg",
    "emision": 1990,
    "titulo": "10+2",
    "anyo": 1990,
    "fuentes": [
      {
        "nombre": "Canta amb el 10+2 (YouTube)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "9 cançons",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ_-j6RSQ2m0M4VepAeKre5v"
      },
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "10+2 català capítol"
      }
    ]
  },
  {
    "id": "animaniacs",
    "portada": "https://i.ytimg.com/vi/Cat8VQcvUkw/hqdefault.jpg",
    "emision": 1995,
    "titulo": "Animaniacs",
    "anyo": 1993,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Animaniacs capítulo completo castellano"
      },
      {
        "nombre": "Capítulos sueltos (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "14 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLqjfJ2LcU1kA5pQU621qetSrFfMQsRt9-",
        "ids": [
          "Cat8VQcvUkw",
          "8_Hg3lQoMNk",
          "6wOqn_nclQQ",
          "0Y28nRicVFk",
          "QPdWkH1AO70",
          "djbFOgDb5cw",
          "R6MVce7Me7M",
          "mpRl31fY_sw",
          "E0VFtgX-c7U",
          "LZ-eGqoDITo",
          "xWbn8KvLXbw",
          "GISXGJFPJxA",
          "aLPyeTPNLoY",
          "xbGEQppvItI"
        ],
        "titulos": [
          "Animaniacs (Español Latino)",
          "Animaniacs Hace cuatro dolores y siete migrañas 1/2 (español latino)",
          "Animaniacs Hace cuatro dolores y siete migrañas 2/2 (español latino)",
          "Animaniacs Season 1 Credits Part 1",
          "Animaniacs Season 1 Credits Part 2",
          "Animaniacs Season 1 Credits Part 3",
          "Animaniacs El canal de Panamá (español latino)",
          "Animaniacs Seasons 2 & 3 Credits",
          "Animaniacs Season 4 Credits",
          "Buena Idea Mala Idea - Animaniacs - Español Latino",
          "Animaniacs Suite  - My Last Video (remade by me)",
          "Animaniacs Season 5 Credits",
          "Animaniacs: Water Tower Ending (Montage)",
          "Animaniacs | Créditos (Español Latino) Parte 1"
        ]
      }
    ]
  },
  {
    "id": "archie-sabrina",
    "emision": 1987,
    "portada": "https://i.ytimg.com/vi/FhpTOfsraBM/hqdefault.jpg",
    "titulo": "Archie i Sabrina",
    "original": "The New Archie and Sabrina Hour",
    "anyo": 1977,
    "pais": "Estados Unidos",
    "estudio": "Filmation",
    "sinopsis": "L'Archie i la seva colla de Riverdale, i la Sabrina, l'aprenenta de bruixa.",
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ-sopxFBbf9Uke8g29idpRu"
      }
    ]
  },
  {
    "id": "banner-y-flappy",
    "emision": 1982,
    "titulo": "Banner y Flappy",
    "original": "Risu no Banner",
    "anyo": 1979,
    "fuentes": [
      {
        "nombre": "Serie completa",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "26 capítulos",
        "tipo": "archive",
        "ids": [
          "banner-y-flappy"
        ]
      },
      {
        "nombre": "Banner y Flappy, serie COMPLETA. (YouTube · OrecchiTV テレビの耳)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PL-VZRg2zNTZq4IXZj8BoQfBO-32p-No6R"
      }
    ]
  },
  {
    "id": "barrio-sesamo",
    "portada": "https://i.ytimg.com/vi/gOKSnJ1Bb5o/hqdefault.jpg",
    "emision": 1983,
    "titulo": "Barrio Sésamo",
    "original": "Sesame Street (versión española)",
    "anyo": 1983,
    "pais": "España",
    "cadena": "TVE",
    "nota": "La etapa de Espinete y Don Pimpón (1983–1987). No es una serie de dibujos, pero va en el mismo saco.",
    "fuentes": [
      {
        "nombre": "Espinete y Don Pimpón",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "165 programas",
        "tipo": "youtube-lista",
        "id": "PLzpBCPOY1XwkmFlu8XY1SAQg9qwVNwXfk"
      },
      {
        "nombre": "Pinball Número (castellano)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "12 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLn09vilUZGcTWGRfKDyLBxtUY3_883se_",
        "ids": [
          "zc4fCBt5VBA",
          "EnDDEAC_-v8",
          "Evr8lPPPTKI",
          "T1VjDTyfT5k",
          "ZPltJpddOsc",
          "v6HV7mp4wmc",
          "Tn9bJ_Lmv8k",
          "MG0qk0li2m4",
          "hSbKj6TgvSc",
          "vGUvxh-bLgU",
          "4lKt9Gt45Hk",
          "NVzRRlCjAbI"
        ],
        "titulos": [
          "Pinball Número 2: Un dia en el carnaval (Español Castellano)",
          "Pinball Número 3: Alcaparras de circo (Español Castellano)",
          "Pinball Número 4: ¡DELANTERA! (Español Castellano)",
          "Pinball Número 5: La única forma de viajar (Español Castellano)",
          "Pinball 6",
          "Pinball Número 7: Gira mundial (Español Castellano)",
          "Pinball Número 8: Locuras del bosque (Español Castellano)",
          "Pinball Número 9: ¡Pleibol! (Español Castellano)",
          "Pinball Número 10: Tiempos medievales (Español Castellano)",
          "Pinball Número 11: Cosas salvajes (Español Castellano)",
          "Pinball Número 12: Turismo, EE. UU. (Español Castellano)",
          "El Fabuloso Juego de los Números(The Great Numbers Game)- Pinball Number Count(12, European Spanish)"
        ]
      },
      {
        "nombre": "DVD: 1, 2, 3 cuenta conmigo",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "1 h",
        "tipo": "youtube-videos",
        "ids": [
          "I5xZt49oGsE"
        ],
        "titulos": [
          "1, 2, 3 cuenta conmigo · El fabuloso juego de los números"
        ]
      }
    ]
  },
  {
    "id": "bateadores",
    "portada": "https://i.ytimg.com/vi/YisLh_LQ7Cs/hqdefault.jpg",
    "emision": 1990,
    "titulo": "Bateadores",
    "original": "Touch",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Castellano (serie completa)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "101 capítulos",
        "tipo": "archive",
        "ids": [
          "bateadores-cast-"
        ]
      }
    ]
  },
  {
    "id": "batman-tas",
    "portada": "https://i.ytimg.com/vi/X9BO258_Vts/hqdefault.jpg",
    "emision": 1993,
    "titulo": "Batman: la serie animada",
    "original": "Batman: The Animated Series",
    "anyo": 1992,
    "fuentes": [
      {
        "nombre": "Capítulos sueltos en archive.org",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "de momento, capítulos 1 y 2",
        "tipo": "archive",
        "ids": [
          "BatmanLaSerieAnimada1992Capitulo01AlasDePiel",
          "BatmanLaSerieAnimada1992Capitulo02CoraznDeHielo"
        ],
        "nota": "De momento solo están subidos estos dos capítulos. «Buscar más partes» encontrará los nuevos si aparecen."
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Batman: la serie animada capítulo completo castellano"
      }
    ]
  },
  {
    "id": "bob-manetes",
    "emision": 1999,
    "portada": "https://i.ytimg.com/vi/657SB8Owgw4/hqdefault.jpg",
    "titulo": "Bob, el manetes",
    "original": "Bob the Builder",
    "anyo": 1998,
    "pais": "Regne Unit",
    "estudio": "HIT Entertainment",
    "sinopsis": "En Bob i les seves màquines, que parlen, ho arreglen tot: «Ho podem fer? Sí, sí que podem!».",
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "5 capítols",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ8hkABU7MOK9GtIFxElJDZS"
      }
    ]
  },
  {
    "id": "bola-de-dan",
    "portada": "https://i.ytimg.com/vi/keG0FeVTVaQ/hqdefault.jpg",
    "emision": 1993,
    "titulo": "Bola de Dan",
    "original": "Honō no Tōkyūji: Dodge Danpei",
    "anyo": 1991,
    "pais": "Japón",
    "estudio": "Sunrise",
    "sinopsis": "Dan llega a un colegio nuevo y lleva a su equipo de balón prisionero a lo más alto, partido a partido y a pelotazos imposibles.",
    "fuentes": [
      {
        "nombre": "Serie completa",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "tipo": "youtube-lista",
        "id": "PLw5sGqz3kVPC7QoQEr6lzYAOFsIAkD8dj"
      }
    ]
  },
  {
    "id": "bola-de-drac",
    "emision": 1990,
    "titulo": "Bola de Drac",
    "original": "Dragon Ball",
    "anyo": 1986,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "sinopsis": "Las aventuras de Son Goku de niño, buscando las siete bolas mágicas junto a Bulma. La serie con la que TV3 marcó a toda una generación.",
    "fuentes": [
      {
        "nombre": "Sèrie completa en català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "boladedrac-cat"
        ]
      },
      {
        "nombre": "Col·lecció DVD Salvat",
        "idioma": [
          "ca",
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVD (MP4 por capítulo + ISO)",
        "nota": "La colección está incompleta en archive.org y se busca sola, así que los discos nuevos aparecerán aquí sin tocar nada. En el navegador solo suena la primera pista de audio del DVD; con el ISO tienes todas.",
        "tipo": "archive-busqueda",
        "q": "identifier:bola-de-drac-dvd-*"
      },
      {
        "nombre": "DVD en català",
        "idioma": [
          "ca"
        ],
        "soporte": "DVD",
        "tipo": "archive",
        "ids": [
          "bola_de_drac_catala_dvd"
        ]
      },
      {
        "nombre": "Doblaje latino (por sagas)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "153 capítulos",
        "tipo": "archive",
        "ids": [
          "dragon-ball-saga-en-busca-de-las-7-esferas-del-dragon",
          "dragon-ball-el-gran-torneo-de-las-artes-marciales",
          "dragon-ball-el-ejercito-de-la-patrulla-roja",
          "dragon-ball-saga-de-uranai-baba",
          "dragon-ball-22-torneo-de-las-artes-marciales",
          "dragon-ball-saga-de-piccolo-daimao",
          "dragon-ball-23-torneo-de-las-artes-marciales"
        ]
      }
    ]
  },
  {
    "id": "bola-de-drac-gt",
    "emision": 1999,
    "titulo": "Bola de Drac GT",
    "original": "Dragon Ball GT",
    "anyo": 1996,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "bola-de-drac-gt"
        ]
      }
    ]
  },
  {
    "id": "bola-de-drac-z",
    "emision": 1994,
    "titulo": "Bola de Drac Z",
    "original": "Dragon Ball Z",
    "anyo": 1989,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "sinopsis": "Goku, ya adulto, se enfrenta a los guerreros del espacio y descubre su origen saiyajin. Aquí, el doblaje catalán de TV3.",
    "fuentes": [
      {
        "nombre": "Sèrie completa en català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "nota": "Capítulos separados, en dos partes.",
        "tipo": "archive",
        "ids": [
          "boladedracz-1",
          "boladedracz-2"
        ]
      },
      {
        "nombre": "Paquets de capítols 1–95 (sagues Saiyan i Freezer)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "MicroHD 1080p (alguns 720p)",
        "nota": "Cada archivo junta 6–7 capítulos (unas 2 horas). La calidad «original» pesa ~13 GB por archivo: si va a tirones, usa la ligera.",
        "tipo": "archive",
        "ids": [
          "01-bola-de-drac-z-raditz-aleitorrent-micro-hd-720p",
          "02-bola-de-drac-z-entrenament-abans-que-arriven-els-super-guerrers-de-lespai-ale",
          "03-bola-de-drac-z-entrenament-amb-el-mestre-kaito-aleitorrent-micro-hd-1080p.mp-4",
          "04-bola-de-drac-z-forca-vital-aleitorrent-micro-hd-1080p",
          "05-bola-de-drac-z-els-super-guerrers-de-lespai-aleitorrent-micro-hd-1080p",
          "06-bola-de-drac-z-son-goku-contra-vegeta-aleitorrent-micro-hd-1080p",
          "07-bola-de-drac-z-la-batalla-den-vegeta-arriva-a-la-fi-aleitorrent-micro-hd-1080p",
          "08-bola-de-drac-z-el-llarg-cami-al-planeta-namek-aleitorrent-micro-hd-1080p",
          "09-bola-de-drac-z-planeta-namek-i-els-esbirros-den-freezer-aleitorrent-micro-hd-1080p",
          "10-bola-de-drac-z-corre-goku-namek-et-necesita-aleitorrent-micro-hd-1080p",
          "11-bola-de-drac-z-les-forces-especials-den-freezer-aleitorrent-micro-hd-1080p",
          "12-bola-de-drac-z-el-nou-poder-den-goku-cap.-64-69-aleitorrent-micro-hd-1080p",
          "13-bola-de-drac-z-lintens-combat-amb-les-forces-especials.-cap-70-75-aleitorrent-micro-hd-1080p",
          "14-bola-de-drac-z-la-nova-transformacio-den-freezer-cap-76-82-aleitorrent-micro-hd-1080p",
          "15-bola-de-drac-z-aguanta-vegeta-cap-83-88-aleitorrent-micro-hd-1080p",
          "16-bola-de-drac-z-son-goku-contra-freezer-el-combat-final-cap-89-95-aleitorrent-micro-hd-1080p"
        ]
      },
      {
        "nombre": "Pel·lícules",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "MicroHD 720p",
        "tipo": "archive",
        "ids": [
          "bola-de-drac-aventura-mistica-1988-aleitorrent",
          "bola-de-drac-z-garlick-junior-immortal-1989-aleitorrent-micro-hd-720p"
        ]
      },
      {
        "nombre": "Doblaje latino (por sagas)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "291 capítulos",
        "tipo": "archive",
        "ids": [
          "dragon-ball-z-los-saiyajin-del-espacio",
          "dragon-ball-z-091-namek",
          "dragon-ball-z-el-regreso-de-garlick-jr",
          "dragon-ball-z-137-saga-de-los-androides",
          "dragon-ball-z-193-saga-de-cell",
          "dragon-ball-z-majin-buu"
        ]
      }
    ]
  },
  {
    "id": "bravestarr",
    "emision": 1988,
    "titulo": "BraveStarr",
    "original": "BraveStarr",
    "anyo": 1987,
    "pais": "Estados Unidos",
    "estudio": "Filmation",
    "sinopsis": "Un marshal con poderes animales mantiene el orden en un planeta del Lejano Oeste espacial.",
    "fuentes": [
      {
        "nombre": "Zona Retro (archive.org)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "16 capítulos",
        "tipo": "archive",
        "ids": [
          "BraveStar"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "calimero",
    "portada": "https://i.ytimg.com/vi/mULG2NY_lH0/hqdefault.jpg",
    "emision": 1991,
    "titulo": "Calimero",
    "anyo": 1974,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Calimero català capítol"
      },
      {
        "nombre": "Capítulos (italiano y portugués)",
        "idioma": [
          "it",
          "pt"
        ],
        "soporte": "TV",
        "calidad": "73 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLgXbIioh5mVq1xYrg902SqLh_lxf2xeVH",
        "ids": [
          "6uCb2-snKXM",
          "jPxjv5SXqfE",
          "GMChTAtCpyw",
          "x88Sin7A78E",
          "7aXfqIEr8kI",
          "4Z3lK5-KmoU",
          "WbnuAbLy3bY",
          "b-3cGth7HZk",
          "xor8Z1YpO3U",
          "wO96Nu_LwJc",
          "yaejgvTQ7d0",
          "nRLhGn9g7VQ",
          "Xvj2WIzizDg",
          "5oWZ-rx3ZFk",
          "qWynRVF3tUg",
          "QSc0wu5yvDQ",
          "ZzEcc7B4Wzc",
          "3x8dlNF-lRE",
          "Wcj1g7IDl0c",
          "CrZ6aXO-HJE",
          "sWFtBNzLACQ",
          "4QBOiAYalq4",
          "sDu9hHtI_o4",
          "flmrVf2c8yM",
          "Rc3KJGWW4ZI",
          "dghd-mc4aeE",
          "i8q_2Q5I5Bs",
          "mT5hDeCxw1M",
          "jHY9PRm5UHo",
          "DTb3vBA71gw",
          "aj142NNG-kQ",
          "vnBM1GWqE48",
          "7ALEb30Da0Y",
          "c-Y5nFRVSmc",
          "KRU4CUkn_mQ",
          "Anbf4RV1TOE",
          "KwAM1hPASiU",
          "Eo1iUbeTs6c",
          "Lfwbist-D3Y",
          "F8GI_lY1a84",
          "I4TPHhfOc6A",
          "H07Csfx7Jvc",
          "eHmquAM5f-Q",
          "Nq0lTKXB0_w",
          "pMrvfbT3MJE",
          "dRy0Ev3XjGQ",
          "grA1Nulevjw",
          "FuQc2Y9LSXE",
          "2WVMykxZErY",
          "oY7f50GrC-Q",
          "Pvw-nBxsnWY",
          "4sQcoI0D8wA",
          "bE6LZAwz0-A",
          "vix2X3tPIQw",
          "IalILxRd36Y",
          "qPbuNyCJGzQ",
          "EmhMps-HFrc",
          "lX9AmA9VWR8",
          "bgTPGcyUuos",
          "u3xpLI-Cc6Y",
          "sURKCJGwpkg",
          "KD64Y9U_3cU",
          "5kFG_0R92H4",
          "jsu1DhUXhqs",
          "aqxhBWb5EbY",
          "cEiLr_sr2B4",
          "wG6VLiT2x_0",
          "rJ0ZEdc7he0",
          "25ErpDkzNA0",
          "ELuzKUfurvs",
          "UD0CS42v-yc",
          "AQc2fXHEP3Y",
          "vbMSBfe8V60"
        ],
        "titulos": [
          "Calimero - S1E1 - La Maggia dei Fiori",
          "Calimero - S1E2- I bigné di Priscilla",
          "Calimero - S1E3 - Buon compleano Priscilla",
          "Calimero - O Pato Desenhista (Completo)",
          "Calimero - O Calimero Voador (Completo)",
          "Calimero - Flores e Vagalumes (Completo)",
          "Calimero - S1E4 - Un gelato Genialissimissimo",
          "Calimero - S1E4 - L'aquilone d'oro",
          "Calimero - S1E9 - La statua fantasma",
          "Calimero - S1E10 - Il codice Do Vinci",
          "Calimero - S1E5 - Piovono meteoriti",
          "Calimero - S1E6 - Panico a quattro voci",
          "Calimero - The Secret Of The Tree - Kids Cartoons",
          "Calimero - S1E15 - Una rapina al formaggio",
          "Calimero - S1E12 - Appuntamento al teatro",
          "Calimero - S1E13 - Un paio di pattini per due",
          "سبيستون - كاليميرو - الحلقة 18 | Spacetoon - Calimero - EP 18",
          "Calimero - S1E17 - Caccia alla chiave",
          "Calimero - S1E7 - La fanfara di Priscilla",
          "Calimero - S1E8 - Calimero, re del banjo",
          "Calimero - S1E11 - Alla richerca dell'orsacchiotto perduto",
          "سبيستون - كاليميرو - الحلقة 24 | Spacetoon - Calimero - EP 24",
          "Calimero Parels voor de ratten",
          "Calimero - S1E14 - Pierro, sei un genio!",
          "Calimero - S1E18 - La mega pianta",
          "سبيستون - كاليميرو - الحلقة 25 | Spacetoon - Calimero - EP 25",
          "Calimero - S1E21 - Tutto per un fumetto",
          "Calimero - S1E22 - Il film di Do Vinci",
          "Calimero - S1E23 - L'abominevole creatura del mulino",
          "Calimero - S1E24 - Le farfalle rosse di Belladagio",
          "Calimero - S1E19 - Anniversario con carote",
          "Calimero - S1E27 - Rick e scomparso",
          "Calimero - S1E20 - La macchina per riordinare",
          "Calimero - S1E25 - Il paurometro",
          "Calimero - S2E01 - La Passeggiata in Bicicletta",
          "Calimero - S1E26 - Mille lucciole",
          "Calimero - S1E29 - Il microfono",
          "Calimero - S1E30 - Lo show di Piero",
          "Calimero - The Hatchington Hop - Kids Cartoons",
          "Calimero - S1E31 - Il re degli origami",
          "Calimero - Priscilla's Ribbon - Kids Cartoons",
          "Calimero - S1E32 - Operazione Coco",
          "Calimero - S1E33 - La palla scomparsa",
          "Calimero - S1E34 - La Belladagia Regia",
          "Calimero - S1E28 - Il bruco mutante di Romy",
          "Calimero - S1E35 - Gli occhiali di Giobatta",
          "Calimero - S1E36 - Operazione Eudora!",
          "Calimero - S2E02 - Una farfalla per Sandro",
          "Calimero - S2E03 - Il boomerang",
          "Cocos à domicile CALIMERO   épisode 4",
          "Calimero - S2E04 - Un Anteprima per Valeriano",
          "Calimero - S2E05 - Piero Giardiniere",
          "Calimero - S2E06 - Doppia Intervista",
          "Calimero - S2E07 - I Segreti Di Do Vinci",
          "Calimero - S2E08 - Il Colorimetro",
          "Calimero - S2E09 - Il Numero Fortunato",
          "Calimero - S2E10 - Il Profumo Alla Violetta",
          "Calimero - S2E11 - Il Mercatino Degli Scambi",
          "Calimero - S2E12 - La Collezione di Conchiglie",
          "Calimero - S2E13 - La Corsa dei Monopattini",
          "Calimero - S2E14 - Il Caso Krachignol",
          "Calimero - S2E15 - Iper Valeriano",
          "Calimero - S2E16 - L'indovina tutto",
          "Calimero - S2E17 - I Coco Giardinieri",
          "Calimero - S2E18 - Il tesoro di Belladagio",
          "Calimero - S2E19 - La sfortuna di Piero",
          "Calimero - S2E20 - Niente Spaghetti per Piero",
          "Calimero - S2E21 - Chi la fa l'aspetti",
          "Calimero - S2E22 - Il re degli scherzi",
          "Calimero - S2E23 - La grande corsa",
          "Calimero - S2E24 - Il ritorno di Ladek",
          "Calimero - S2E25 - Il vaso di Cesira",
          "Calimero - S2E27 - Missione invisibile"
        ]
      }
    ]
  },
  {
    "id": "campeones",
    "portada": "https://i.ytimg.com/vi/Rd0jtrc3Ml8/hqdefault.jpg",
    "emision": 1990,
    "titulo": "Campeones (Oliver y Benji)",
    "original": "Captain Tsubasa",
    "anyo": 1983,
    "fuentes": [
      {
        "nombre": "Oliver y benji. Serie completa ordenada (YouTube · Andres Jesus Bernardo Carranza)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLFWMo_gjXR-P0YdtDG4NlIgEaC9tJaEwl"
      }
    ]
  },
  {
    "id": "candy-candy",
    "portada": "https://i.ytimg.com/vi/XfRi_l-n838/hqdefault.jpg",
    "emision": 1984,
    "titulo": "Candy Candy",
    "anyo": 1976,
    "fuentes": [
      {
        "nombre": "Serie (Zona Retro)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "81 + 23 capítulos",
        "tipo": "archive",
        "ids": [
          "20230517_20230517_1940",
          "20230628_20230628_1426"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Candy Candy capítulo completo castellano"
      }
    ]
  },
  {
    "id": "capitan-harlock",
    "emision": 1984,
    "titulo": "Capitán Harlock",
    "original": "Uchū Kaizoku Captain Harlock",
    "anyo": 1978,
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "42 capítols",
        "tipo": "archive",
        "ids": [
          "el-capita-harlock-cat"
        ]
      }
    ]
  },
  {
    "id": "chicho-terremoto",
    "emision": 1991,
    "titulo": "Chicho Terremoto",
    "original": "Dash Kappei",
    "anyo": 1981,
    "pais": "Japón",
    "estudio": "Tatsunoko Production",
    "sinopsis": "Un chaval bajito y descarado se convierte en la estrella del equipo de baloncesto del instituto, mientras intenta llamar la atención de Rosita.",
    "fuentes": [
      {
        "nombre": "DVD (65 capítulos)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVDRip",
        "tipo": "archive",
        "ids": [
          "chicho_terremoto_1981dvdripmp4cap.-01_65aac2.0_castellano"
        ]
      },
      {
        "nombre": "Serie completa (España)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "tipo": "youtube-lista",
        "id": "PLvX57HUyTZhzJEldRWgsN75TxWFkL6GfW"
      }
    ]
  },
  {
    "id": "rescue-rangers",
    "emision": 1990,
    "portada": "https://archive.org/services/img/618AS",
    "titulo": "Chip y Chop: Guardianes Rescatadores",
    "original": "Chip 'n Dale Rescue Rangers",
    "anyo": 1989,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Television Animation",
    "sinopsis": "Chip, Chop y sus amigos montan una agencia de detectives para resolver los casos demasiado pequeños para la policía.",
    "fuentes": [
      {
        "nombre": "Chip y Dale al rescate (doblaje latino, YouTube)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "1 capítulo (29 min)",
        "nota": "Por ahora, un solo capítulo suelto.",
        "tipo": "youtube-videos",
        "ids": [
          "UotQQGA10gI"
        ],
        "titulos": [
          "Chip y Dale al rescate"
        ]
      },
      {
        "nombre": "LaserDisc americano",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "2 discos",
        "nota": "Edición americana en LaserDisc (inglés). Cada archivo es un disco entero, con 2 o 3 capítulos seguidos.",
        "tipo": "archive",
        "ids": [
          "618AS",
          "1541AS"
        ]
      }
    ]
  },
  {
    "id": "conan-futur",
    "emision": 1990,
    "titulo": "Conan, el noi del futur",
    "original": "Mirai Shōnen Conan",
    "anyo": 1978,
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "26 capítols",
        "tipo": "archive",
        "ids": [
          "conan-el-noi-del-futur"
        ]
      }
    ]
  },
  {
    "id": "disney-cortos",
    "emision": 1975,
    "portada": "https://archive.org/services/img/395AS",
    "titulo": "Cortos clásicos de Disney",
    "original": "Walt Disney Cartoon Classics",
    "anyo": 1935,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Productions",
    "sinopsis": "Mickey, Donald, Goofy y Pluto en los cortos de los años 30 a 50, recopilados en LaserDisc.",
    "fuentes": [
      {
        "nombre": "Chip y Chop: La guerra de las manzanas (castellano)",
        "idioma": [
          "es"
        ],
        "soporte": "VHS",
        "calidad": "recopilación de cortos, 54 min",
        "tipo": "archive",
        "ids": [
          "chip-y-chop-la-guerra-de-las-manzanas"
        ]
      },
      {
        "nombre": "Cartoon Classics en LaserDisc",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "6 discos",
        "nota": "Edición americana en LaserDisc (inglés). Cada archivo es un disco entero, con 2 o 3 capítulos seguidos.",
        "tipo": "archive",
        "ids": [
          "395AS",
          "396AS",
          "868AS",
          "1540AS",
          "670AS",
          "798AS"
        ]
      },
      {
        "nombre": "Steamboat Willie (copia en 16 mm, 4K)",
        "idioma": [
          "en"
        ],
        "soporte": "16 mm",
        "calidad": "escaneo 4K",
        "tipo": "archive",
        "ids": [
          "steamboat-willie-16mm-film-scan-4k-lossless"
        ],
        "minMB": 0
      },
      {
        "nombre": "Silly Symphonies (LaserDisc japonés)",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "6 cortos",
        "tipo": "archive",
        "ids": [
          "SF068-1128"
        ],
        "minMB": 0
      }
    ]
  },
  {
    "id": "dartacan",
    "portada": "https://i.ytimg.com/vi/J9jaLvw6QiM/hqdefault.jpg",
    "emision": 1982,
    "titulo": "D'Artacán y los tres mosqueperros",
    "anyo": 1981,
    "pais": "España · Japón",
    "estudio": "BRB Internacional / Nippon Animation",
    "episodios": 26,
    "sinopsis": "Un joven perro gascón llega a París para ser mosqueperro del rey, junto a Amis, Pontos y Dogos y frente a Milady y Richelieu.",
    "fuentes": [
      {
        "nombre": "Serie completa (canal oficial)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "29 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLQ1EusvOGEavUOGO6nTfwDGj8NvrbaDgg",
        "ids": [
          "J9jaLvw6QiM",
          "8YJGu6lP0uI",
          "MVakzlPcZ18",
          "TtT3b8eHINs",
          "9SjTFaqwQ10",
          "B-qnyune9jE",
          "RTd7SUGgriE",
          "vxy4YL3vR0M",
          "I8e_PdBOD9o",
          "y0B_LNZCqDc",
          "-DRKAUf7jTA",
          "Pn8GMp300Jg",
          "gQNzwzNg92Q",
          "p7tCYa5dePk",
          "E4o-2sIFEzU",
          "9ywMSTRDsGU",
          "PWBAd4Iw_2I",
          "c_cFzPWIg3A",
          "Abw8rdfasOg",
          "zIPuob5EO3w",
          "U0MqTBkSq1I",
          "4AkpRbZS8j4",
          "G-C52RRl11o",
          "K-woKlBoHXM",
          "Voll9KwiyxI",
          "NNrK2CSCpZk",
          "1p5LuYkCjHc",
          "5D7pK994B30",
          "_PVY1umyTbY"
        ],
        "titulos": [
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 01",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 02",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 03",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 04",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 05",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 06",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 07",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 08",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 09",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 10",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 11",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 12",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 13",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 14",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 15",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 16",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 17",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 18",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 19",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 20",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 21",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 22",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 23",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 24",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 25",
          "D'Artacán y los tres Mosqueperros | Dibujos Animados | Episodio 26",
          "D'Artacán y los tres Mosqueperros | 1: El viaje de D'Artacán | Dibujos Animados | Nostalgia",
          "D'Artacán y los tres Mosqueperros | 3: París, La Capital de Ensueño | Dibujos Animados",
          "D'Artacán y los tres Mosqueperros | 2: El misterioso caballero del bigote negro | Dibujos Animados"
        ]
      }
    ]
  },
  {
    "id": "david-el-gnomo",
    "emision": 1985,
    "titulo": "David el gnomo",
    "anyo": 1985,
    "pais": "España",
    "estudio": "BRB Internacional",
    "episodios": 26,
    "sinopsis": "David, médico de los animales del bosque, viaja en su zorro Swift junto a Lisa para curar, proteger la naturaleza y burlar a los trolls.",
    "fuentes": [
      {
        "nombre": "Episodios completos (canal oficial David el Gnomo)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-lista",
        "id": "PL6jgvKHZMaUX_JfZPZ_GCsHx1aSNmnIjo"
      },
      {
        "nombre": "The World of David the Gnome (doblaje inglés de CINAR)",
        "idioma": [
          "en"
        ],
        "soporte": "TV",
        "calidad": "serie completa",
        "tipo": "archive",
        "ids": [
          "David_The_Gnome"
        ]
      }
    ]
  },
  {
    "id": "diari-escolar",
    "portada": "https://i.ytimg.com/vi/QHNZBf4HCQA/hqdefault.jpg",
    "emision": 1991,
    "titulo": "Diari d'un escolar",
    "original": "Ai no Gakkō Cuore Monogatari",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Diari d'un escolar català capítol"
      }
    ]
  },
  {
    "id": "dr-slump",
    "emision": 1991,
    "titulo": "Doctor Slump",
    "original": "Dr. Slump – Arale-chan",
    "anyo": 1981,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "sinopsis": "Arale, la niña robot que fabricó el despistado profesor Senbei, siembra el caos en la Villa Pingüino. La otra serie de Toriyama que hizo historia en las teles autonómicas.",
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime, 5 paquets)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "1080p reescalado",
        "nota": "Unos 50 capítulos por paquete. La web busca los paquetes sola, así que si sube el que falta aparecerá aquí.",
        "tipo": "archive-busqueda",
        "q": "uploader:\"elmilloranime@gmail.com\" AND title:(\"Dr Slump\")"
      },
      {
        "nombre": "Pel·lícules i OVAs",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "OVAS-PELIS-DR-SLUMP"
        ]
      }
    ]
  },
  {
    "id": "doraemon",
    "portada": "https://i.ytimg.com/vi/J0hpKUZlqj8/hqdefault.jpg",
    "emision": 1994,
    "titulo": "Doraemon",
    "anyo": 1979,
    "fuentes": [
      {
        "nombre": "Doraemon (Català) (YouTube · magiblot1)",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLOvgjgsJe2Y7IAv2wEV017yR4YZz3qU9I"
      },
      {
        "nombre": "Doraemonn! En castellano (YouTube · ★•𝚡𝚒𝚖𝚎•★)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLhpZujA6kzEfrtn_AstRBA381QpiMl53S"
      },
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "17 capítols",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ90Wm_-4w-CU-yW7v9vqRHM"
      }
    ]
  },
  {
    "id": "dragon-quest",
    "emision": 1991,
    "portada": "https://archive.org/services/img/dragon-quest-1989-e-28-42",
    "titulo": "Dragon Quest: la leyenda de Abel",
    "original": "Dragon Quest: Yūsha Abel Densetsu",
    "anyo": 1989,
    "pais": "Japón",
    "estudio": "Studio Comet",
    "fuentes": [
      {
        "nombre": "Capítulos 28 a 42 (japonés)",
        "idioma": [
          "ja"
        ],
        "soporte": "TV",
        "calidad": "15 capítulos",
        "tipo": "archive",
        "ids": [
          "dragon-quest-1989-e-28-42"
        ],
        "minMB": 0
      }
    ]
  },
  {
    "id": "gari-gori",
    "emision": 1987,
    "titulo": "El bosc de Gari-Gori",
    "anyo": 1986,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El bosc de Gari-Gori català capítol"
      }
    ]
  },
  {
    "id": "bosque-de-tallac",
    "portada": "https://i.ytimg.com/vi/Asptr3XBwb4/hqdefault.jpg",
    "emision": 1983,
    "titulo": "El bosque de Tallac",
    "original": "Seton Dōbutsuki Kuma no Ko Jacky",
    "anyo": 1977,
    "fuentes": [
      {
        "nombre": "El bosque de Tallac (YouTube · Studio100 Kids España)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-lista",
        "id": "PLBy6KvkIQY3_uSB8mDx1dIJZSqONcgCvv"
      }
    ]
  },
  {
    "id": "dexter",
    "portada": "https://i.ytimg.com/vi/9dphyrr0rBY/hqdefault.jpg",
    "emision": 1998,
    "titulo": "El laboratorio de Dexter",
    "original": "Dexter's Laboratory",
    "anyo": 1996,
    "fuentes": [
      {
        "nombre": "Capítulos (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "22 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLiwI3TfbJxIvCnjmSw68u2IiOtiG1aKBF",
        "ids": [
          "rD8c1HocF3s",
          "0GpHRzY6ejY",
          "3bLNQgRn-Wg",
          "_Ih402VL9lQ",
          "2kArCRjT29w",
          "GI45E_rAcXM",
          "M-zhERSzzb4",
          "UqbftVEsqKA",
          "e4FIvM_gvqM",
          "6-OSyz3qitc",
          "6-OSyz3qitc",
          "eCPLWS5l2m8",
          "jG4Ij4btLWw",
          "CCGRe3RFA-U",
          "fEIe8-3O2fM",
          "0aTPFwlGNcs",
          "RXrQgtiZO-k",
          "6Z3RcjHBhL0",
          "DkNkuq35Oy8",
          "QWSTsb2DobI",
          "M3sjFQVi2pE",
          "DEBfRdQX4EI"
        ],
        "titulos": [
          "Dexter se convierte en un anciano",
          "Omelette du fromage | El laboratorio de Dexter | HBO Max",
          "FULL EPISODE: Babysitter Blues/Valhallen's Room/Dream Machine | Dexter's Lab | Cartoon Network",
          "Pelicula Dexter completa español latino",
          "Omelette du Fromage | Dexter's Laboratory | Cartoon Network",
          "Dexter consigue una novia | El laboratorio de Dexter | HBO Max",
          "Dexter's Laboratory | Dee Dee's Science Project | Cartoon Network",
          "Dexter's Laboratory | Now That's a Stretch | Cartoon Network",
          "Dexter's Laboratory | Rude Awakening | Cartoon Network",
          "Dexter's Laboratory | Figure Not Included | Clip | Cartoon Network",
          "Dexter's Laboratory | Figure Not Included | Clip | Cartoon Network",
          "Dexter's Laboratory | Chupacabra | Cartoon Network",
          "Dexter's Laboratory | Handsome Dexter | Cartoon Network",
          "Dexter's Laboratory | Santa Who? | Cartoon Network",
          "Dexter's Laboratory | Amish Camp | Cartoon Network",
          "Dexter's Secret Formula Music Video - Featuring will.i.am",
          "Dexter's Laboratory | Tall Tales | Cartoon Network",
          "Dexter's Laboratory | Dexter In Love | Cartoon Network",
          "El Laboratorio de Dexter - Episodio 1 Temporada 1 (Parte 1)",
          "EL LABORATORIO DE DEXTER // El pescado",
          "Dexter's Laboratory | Dexter In Love | Nostalgia | Cartoon Network",
          "Dexter's Laboratory - Dee Dee mensional (Preview)"
        ]
      },
      {
        "nombre": "Ego Trip (película, inglés, 1080p)",
        "idioma": [
          "en"
        ],
        "soporte": "TV",
        "calidad": "1080p",
        "tipo": "youtube-videos",
        "ids": [
          "F0slTxzpVUU"
        ],
        "titulos": [
          "Dexter's Laboratory: Ego Trip (1999)"
        ]
      }
    ]
  },
  {
    "id": "llibre-selva",
    "portada": "https://i.ytimg.com/vi/ivKAgSVMvrI/hqdefault.jpg",
    "emision": 1990,
    "titulo": "El llibre de la selva",
    "original": "Janguru Bukku Shōnen Mowgli",
    "anyo": 1989,
    "fuentes": [
      {
        "nombre": "Versió en català (archive.org, 1 h 41 min)",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "calidad": "1 vídeo de 101 min",
        "tipo": "archive",
        "ids": [
          "el-llibre-de-la-selva"
        ],
        "minMB": 0
      },
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El llibre de la selva català capítol"
      }
    ]
  },
  {
    "id": "magic-brufi",
    "portada": "https://i.ytimg.com/vi/l3M2IpceQ3s/hqdefault.jpg",
    "emision": 1986,
    "titulo": "El món màgic del màgic Brufi",
    "anyo": 1984,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El món màgic del màgic Brufi català capítol"
      }
    ]
  },
  {
    "id": "donkey-kong-country",
    "emision": 1997,
    "titulo": "El país de Donkey Kong",
    "original": "Donkey Kong Country",
    "anyo": 1997,
    "pais": "Canadá · Francia",
    "estudio": "Mainframe Entertainment / Medialab",
    "sinopsis": "Una de las primeras series hechas enteras por ordenador: Donkey Kong, Diddy y compañía protegen el coco de cristal de la isla Kongo.",
    "fuentes": [
      {
        "nombre": "Doblaje latino (todos los episodios)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "HD",
        "tipo": "archive",
        "ids": [
          "el-pais-de-donkey-kong-espanol-latino"
        ]
      }
    ]
  },
  {
    "id": "perro-de-flandes",
    "portada": "https://i.ytimg.com/vi/aYO8nWV7n70/hqdefault.jpg",
    "emision": 1984,
    "titulo": "El perro de Flandes",
    "original": "Furandāsu no Inu",
    "anyo": 1975,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El perro de Flandes capítulo completo castellano"
      }
    ]
  },
  {
    "id": "petit-princep",
    "portada": "https://i.ytimg.com/vi/kEDAWp-u0UM/hqdefault.jpg",
    "emision": 1991,
    "titulo": "El petit príncep",
    "original": "Hoshi no Ōjisama Puchi Purinsu",
    "anyo": 1978,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El petit príncep català capítol"
      }
    ]
  },
  {
    "id": "rei-artur",
    "portada": "https://s2.dmcdn.net/v/VVbep1gw_p_bgl1KC/x720",
    "emision": 1985,
    "titulo": "El rey Arturo (El rei Artur)",
    "original": "Entaku no Kishi Monogatari: Moero Arthur",
    "anyo": 1979,
    "fuentes": [
      {
        "nombre": "Capítulos en Dailymotion",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "9 capítulos (faltan algunos)",
        "tipo": "dailymotion-videos",
        "ids": [
          "x8qkw8j",
          "x81cx2v",
          "x81hi7k",
          "x820ele",
          "x820eno",
          "x6pn00p",
          "x6pnbmo",
          "x6qu7ls",
          "x6sze3w"
        ],
        "titulos": [
          "1. La afortunada aventura de Arturo",
          "Capítulo 2",
          "Capítulo 3",
          "Capítulo 4",
          "Capítulo 5",
          "Capítulo 7",
          "Capítulo 8",
          "Capítulo 9",
          "Capítulo 11"
        ]
      },
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El rei Artur català capítol"
      }
    ]
  },
  {
    "id": "trito-del-mar",
    "emision": 1991,
    "titulo": "El tritó del mar",
    "original": "Umi no Toriton",
    "anyo": 1972,
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "el-trito-del-mar"
        ]
      }
    ]
  },
  {
    "id": "bobobobs",
    "portada": "https://i.ytimg.com/vi/hg1iZ0BMFok/hqdefault.jpg",
    "emision": 1988,
    "titulo": "Els Bobobobs",
    "original": "Bobobobs",
    "anyo": 1988,
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "4 capítols",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ86SeDn-h-tS5P6Exc8wWk7"
      },
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Els Bobobobs català capítol"
      }
    ]
  },
  {
    "id": "galaxy-rangers",
    "emision": 1990,
    "titulo": "Els Guardians de la Galàxia",
    "original": "The Adventures of the Galaxy Rangers",
    "anyo": 1986,
    "pais": "Estados Unidos · Japón",
    "estudio": "Gaylord / Transcom, animación de Tokyo Movie Shinsha",
    "episodios": 65,
    "sinopsis": "Un western espacial: en 2086, cuatro rangers con implantes biónicos patrullan la galaxia contra la Reina de la Corona. En castellano se llamó «La Patrulla Galáctica»; en Canal 9, «Els Guardians de la Galàxia».",
    "fuentes": [
      {
        "nombre": "Doblatge valencià (Canal 9)",
        "idioma": [
          "va"
        ],
        "soporte": "TV",
        "nota": "De momento solo hay un capítulo («Rebel·lió en la presó»). Si aparecen más, «Buscar más partes» los encontrará.",
        "tipo": "archive",
        "ids": [
          "els-guardians-de-la-galaxia-galaxy-rangers-rebel.lio-en-la-preso-valencia"
        ]
      },
      {
        "nombre": "La Patrulla Galáctica — serie completa",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVDRip (65 capítulos)",
        "nota": "El archivo original lleva castellano, latino e inglés; la copia que reproduce el navegador solo conserva la primera pista.",
        "tipo": "archive",
        "ids": [
          "la-patrulla-galactica-1986-galaxy-rangers"
        ]
      }
    ]
  },
  {
    "id": "teletubbies",
    "emision": 1999,
    "portada": "https://i.ytimg.com/vi/Hr6NrShnA8A/hqdefault.jpg",
    "titulo": "Els Teletubbies",
    "original": "Teletubbies",
    "anyo": 1997,
    "pais": "Regne Unit",
    "estudio": "Ragdoll / BBC",
    "sinopsis": "En Tinky Winky, la Dipsy, la Laa-Laa i en Po, al seu turó de gespa amb el sol que riu.",
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "5 capítols",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ8r-CY6piNg2jFdJrmmAVLP"
      }
    ]
  },
  {
    "id": "erase-espacio",
    "portada": "https://i.ytimg.com/vi/OcFAYKxK_eI/hqdefault.jpg",
    "emision": 1983,
    "titulo": "Érase una vez... el espacio",
    "original": "Il était une fois... l'espace",
    "anyo": 1982,
    "fuentes": [
      {
        "nombre": "Serie completa en castellano (HD 1080)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "26 capítulos · 1080p",
        "tipo": "youtube-videos",
        "lista": "PLbBEI8QS_lSDQwCwPCeMGsHvrNLRpPkEA",
        "ids": [
          "OcFAYKxK_eI",
          "TOBEzWi_KSg",
          "nJfzr7ZPjHU",
          "-WdPGpOp-yA",
          "qzO4sCyhJj0",
          "9LcXge5O3rk",
          "APFj9Pm8foE",
          "k2QLX8sJjoU",
          "E2Rm36ZfTBU",
          "DSyFYDoUJD8",
          "zS2NOfxuMeM",
          "8v0Nr6RsPz0",
          "KYH8Ovl3jcQ",
          "R5yffLkRUQg",
          "Irt6NZhIBII",
          "pokLRA1WyyE",
          "_DLYgJ8GHeg",
          "cOm5fU5FPhk",
          "7ADFiCmlFsw",
          "U-KxlL13OR0",
          "c9AZUYtLl5c",
          "jPu00Jn_LMI",
          "VsPLlWrik6E",
          "2U096oOKyAE",
          "Vi8i8FV1FH4",
          "7muABJSAf-4"
        ],
        "titulos": [
          "Erase una vez... el espacio - 01 - El planeta Omega - HD 1080",
          "Erase una vez... el espacio - 02 - Los saurios - HD 1080",
          "Erase una vez... el espacio - 03 - El planeta verde - HD 1080",
          "Erase una vez... el espacio - 04 - El sector de Andrómeda - HD 1080",
          "Erase una vez... el espacio - 05 - Los Cromañones - HD 1080",
          "Erase una vez... el espacio - 06 - La insurrección de los robots - HD 1080",
          "Erase una vez... el espacio - 07 - El planeta “Mythos” - HD 1080",
          "Erase una vez... el espacio - 08 - El largo viaje - HD 1080",
          "Erase una vez... el espacio - 09 - Casiopea - HD 1080",
          "Erase una vez... el espacio - 10 - El planeta despedazado - HD 1080",
          "Erase una vez... el espacio - 11 - Los náufragos del espacio - HD 1080",
          "Erase una vez... el espacio - 12 - Los gigantes - HD 1080",
          "Erase una vez... el espacio - 13 - Los incas - HD 1080",
          "Erase una vez... el espacio - 14 - El hogar de los dinosaurios - HD 1080",
          "Erase una vez... el espacio - 15 - Los anillos de Saturno - HD 1080",
          "Erase una vez... el espacio - 16 - La amenaza imparable - HD 1080",
          "Erase una vez... el espacio - 17 - Tierra - HD 1080",
          "Erase una vez... el espacio - 18 - La Atlántida - HD 1080",
          "Erase una vez... el espacio - 19 - Extraño retorno hacia Omega - HD 1080",
          "Erase una vez... el espacio - 20 - El desquite de los robots - HD 1080",
          "Erase una vez... el espacio - 21 - Los humanoides - HD 1080",
          "Erase una vez... el espacio - 22 - Un mundo hostil - HD 1080",
          "Erase una vez... el espacio - 23 - La ciudad voladora - HD 1080",
          "Erase una vez... el espacio - 24 - El gran ordenador - HD 1080",
          "Erase una vez... el espacio - 25 - Combate de titanes - HD 1080",
          "Erase una vez... el espacio - 26 - El infinito del espacio - HD 1080"
        ]
      }
    ]
  },
  {
    "id": "erase-hombre",
    "emision": 1979,
    "titulo": "Érase una vez... el hombre",
    "original": "Il était une fois... l'homme",
    "anyo": 1978,
    "fuentes": [
      {
        "nombre": "Serie completa (YouTube · Voltioman)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "26 capítulos",
        "tipo": "youtube-lista",
        "id": "PLVj8WRimQ8BlziON27ahtj879pEl0GvJc"
      },
      {
        "nombre": "Castellano",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "720p",
        "tipo": "archive",
        "ids": [
          "EraseUnaVezElHombre25LosANosLocos720p"
        ]
      }
    ]
  },
  {
    "id": "erase-una-vez-la-vida",
    "portada": "https://i.ytimg.com/vi/nLDEiaAyPpA/hqdefault.jpg",
    "emision": 1988,
    "titulo": "Érase una vez… la vida",
    "original": "Il était une fois… la vie",
    "anyo": 1987,
    "pais": "Francia",
    "estudio": "Procidis",
    "episodios": 26,
    "sinopsis": "El Maestro y sus glóbulos explican cómo funciona el cuerpo humano por dentro.",
    "fuentes": [
      {
        "nombre": "Serie completa en HD (YouTube)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "1080p, 26 capítulos",
        "tipo": "youtube-lista",
        "id": "PLbBEI8QS_lSD-tTrgx5ZR7-vIaoiOCU8D"
      },
      {
        "nombre": "Imagen de DVD (ISO)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "nota": "Por ahora solo hay un ISO para descargar, que no se puede ver en el navegador.",
        "tipo": "archive",
        "ids": [
          "erase-una-vez-la-vida"
        ]
      }
    ]
  },
  {
    "id": "looney-tunes",
    "emision": 1970,
    "portada": "https://i.ytimg.com/vi/np1q0zcLfEY/hqdefault.jpg",
    "titulo": "Fantasías animadas de ayer y hoy",
    "original": "Looney Tunes / Merrie Melodies",
    "anyo": 1940,
    "pais": "Estados Unidos",
    "estudio": "Warner Bros. Cartoons",
    "sinopsis": "Los cortos clásicos de Bugs Bunny, el Pato Lucas, Porky, Silvestre y Piolín, el Coyote y el Correcaminos.",
    "fuentes": [
      {
        "nombre": "Cortos clásicos (doblaje mexicano de época)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "261 cortos",
        "tipo": "youtube-lista",
        "id": "PL3361Cbq_LMymyrjnZmC0ris9tNiVhX8d"
      },
      {
        "nombre": "Canal oficial Warner Bros. Classics (inglés)",
        "idioma": [
          "en"
        ],
        "soporte": "Web",
        "calidad": "90 recopilaciones de cortos",
        "nota": "Recopilaciones oficiales de unos 30 a 60 minutos. Los cortos tienen poco diálogo.",
        "tipo": "youtube-videos",
        "ids": [
          "Fg_KxhW8-PY",
          "_aX2y1Qc5_U",
          "iYHrd97CM8E",
          "mVc8NMldpls",
          "equDXjlJZd0",
          "V0OmwDh4Z2g",
          "JGNLwNBEQJo",
          "9kY0iaKlYQM",
          "7gZQcEM_uQc",
          "w7sICPn17uE",
          "ALfpvnWjNAg",
          "LXe5vIETox8",
          "7sL__iyyQj8",
          "deJinoeuEM0",
          "DuXwFlL8Usk",
          "uwaPJnLKme4",
          "JE4xmxXAfyY",
          "BYVoZ-NPW80",
          "oS779xczKdk",
          "NMJ5abap8-4",
          "RQyut1Cl1TI",
          "QRSgRILrW14",
          "ZDeJn6S3_Ww",
          "7QfOHqclnLs",
          "rfvq3CzrJls",
          "KOaFsHpFLQM",
          "HXh6VTikQDE",
          "Wmrjy7itGY0",
          "hdGjw10mCAI",
          "UIs6M03d9DQ",
          "g5F-hLzmwTM",
          "a7To0-PEZOs",
          "ueHkKj_aXxs",
          "a1Y9CumuL-M",
          "UZN8baxCgrg",
          "SJtRdEAedOc",
          "R4-3uXHR9og",
          "N3JYlyt4hiA",
          "F_ETvHtwA10",
          "8qI4zOL2co8",
          "pT1zez54Byk",
          "yqw8NxtMOyE",
          "XTkUnMRpRi0",
          "kTAy9G876sY",
          "gMROhJXSsMk",
          "Zuc486qwfMY",
          "_mHcWWOa3aI",
          "jNuQ6QL7g-4",
          "T-mqWkJ99RY",
          "MFzBll9KQWU",
          "HEi0wlQl4w4",
          "kUO_PSVUrRU",
          "4ERPrxW_w60",
          "rCqTPilUnEc",
          "QJzC19JQWr8",
          "imGNdac-hIY",
          "DBoIxPPyAas",
          "c8Z-Yi-Jqy8",
          "mCWtvPIUJj4",
          "8JuVMoGj6fE",
          "0g355lFHwMs",
          "LQ7gni_c_MA",
          "QqR8qvuPu7o",
          "P7fy97pEhHs",
          "2Mb3gViBg04",
          "HgFgRs6ZP7M",
          "-UAgcfA6TLQ",
          "RwpoBpPuZTM",
          "lMqdle59Kkc",
          "GaSM5qlU5Vg",
          "hAjFt9bF_M4",
          "ssrPJqLMcqE",
          "Wx2tCHwVDUo",
          "qlO3m2zpNSA",
          "AZ7PQAF8S2E",
          "heMJpbCXFbA",
          "L6NCUy0CEEA",
          "ugJNvkg8o8M",
          "NYCzCADT3yM",
          "3dqra_9FKCM",
          "U-noH_hzCQ0",
          "lFI63GKOp0Q",
          "--nT4ykK9Uw",
          "prToAbTu-gU",
          "axn1X-Kbs5g",
          "5PwzUjgQBpc",
          "OJB0l7ESe3c",
          "7sx78tmgiGA",
          "06tEl6aackM",
          "Rb3gDFLguUI"
        ],
        "titulos": [
          "1 Hour of Classic Cartoon Icons",
          "Bugs Bunny & Daffy Duck recopilación",
          "Bugs Bunny & Pals capítulos completos",
          "Bugs Bunny 1950's capítulo completo recopilación",
          "Bugs Bunny capítulo completo recopilación",
          "Bugs Bunny recopilación",
          "Bugs Bunny Races Cecil Turtle | recopilación",
          "Bugs Bunny and Daffy Duck recopilación",
          "Bugs Bunny vs. Yosemite Sam Mega capítulos completos recopilación",
          "Bugs, Daffy, Porky, & Wile Cartoon Icons recopilación",
          "Bugs, Porky, Daffy, Sylvester, Elmer, Yosemite Sam recopilación",
          "Cartoon Icons recopilación: Bugs, Daffy, Foghorn, & Sylvester",
          "Classic Bugs Bunny & Elmer Fudd recopilación",
          "Classic Bugs Bunny recopilación",
          "Classic Bugs Bunny and Daffy Duck recopilación",
          "Classic Bugs Bunny and Elmer Fudd recopilación",
          "Classic Bugs Bunny and Yosemite Sam recopilación",
          "Classic Bugs Bunny vs. Yosemite Sam recopilación",
          "Classic Bugs, Daffy, Wile, & Porky Cartoon Icons recopilación",
          "Classic Daffy Duck recopilación",
          "Classic Daffy Duck Episodes recopilación!",
          "Classic Daffy Duck recopilación",
          "Classic Daffy Duck recopilación",
          "Classic Daffy Duck recopilación",
          "Classic Daffy Duck recopilación",
          "Classic Elmer Fudd & Sylvester Episodes",
          "Classic Foghorn Leghorn & Dog recopilación",
          "Classic Foghorn Leghorn recopilación",
          "Classic Holiday Moments recopilación",
          "Classic Porky Pig recopilación",
          "Classic Porky Pig and Daffy Duck recopilación",
          "Classic Tasmanian Devil Moments recopilación",
          "Classic Tweety & Sylvester recopilación",
          "Classic Winter Moments recopilación",
          "Daffy Duck recopilación",
          "Gossamer and Spooky Scenes recopilación",
          "Halloween Episodes recopilación",
          "Legendary Characters recopilación",
          "Marvin The Martian recopilación",
          "Ralph Wolf and Sam Sheepdog capítulos completos recopilación",
          "Ralph Wolf and Sam Sheepdog recopilación",
          "Road Runner and Wile E. Coyote | Mid-60's recopilación",
          "Tweety Bird and the Bad Ol' Putty Tat",
          "Tweety and Sylvester recopilación",
          "Tweety and Sylvester recopilación",
          "Wile E. Coyote Takes On the Road Runner | recopilación",
          "Wile E. Coyote vs Road Runner recopilación",
          "Witch Hazel and Spooky Scenes recopilación",
          "Yosemite Sam recopilación",
          "Yosemite Sam recopilación",
          "Yosemite Sam, Bugs Bunny recopilación",
          "Yosemite Sam, Bugs, Daffy recopilación",
          "Classic Foghorn Leghorn recopilación | Vol. 1",
          "Classic Bugs Bunny recopilación | Vol. 2",
          "Classic Bugs Bunny recopilación | Vol. 2",
          "Classic Daffy Duck recopilación | Vol. 2",
          "Classic Foghorn Leghorn recopilación | Vol. 2",
          "Classic Foghorn Leghorn recopilación | Vol. 2",
          "Classic Tweety & Sylvester recopilación | Vol. 2",
          "Classic Wile E. Coyote & Road Runner recopilación | Vol. 2",
          "Classic Bugs Bunny recopilación | Vol. 3",
          "Classic Bugs Bunny recopilación | Vol. 3",
          "Classic Daffy Duck recopilación | Vol. 3",
          "Classic Foghorn Leghorn recopilación | Vol. 3",
          "Classic Foghorn Leghorn recopilación | Vol. 3",
          "Classic Wile E. Coyote & Road Runner recopilación | Vol. 3",
          "Classic Bugs Bunny recopilación | Vol. 4",
          "Classic Foghorn Leghorn recopilación | Vol. 4",
          "Classic Foghorn Leghorn recopilación | Vol. 4",
          "Classic Wile E. Coyote vs. Road Runner recopilación | Vol. 4",
          "Classic Bugs Bunny recopilación | Vol. 5",
          "Classic Foghorn Leghorn recopilación | Vol. 5",
          "Classic Foghorn Leghorn recopilación | Vol. 5",
          "Classic Tweety & Sylvester recopilación | Vol. 5",
          "Classic Wile E. Coyote vs. Road Runner recopilación | Vol. 5",
          "Bugs Bunny recopilación | Vol. 6",
          "Classic Wile E. Coyote vs. Road Runner recopilación | Vol. 6",
          "Sylvester & Tweety recopilación | Vol. 6",
          "Bugs Bunny recopilación | Vol. 7",
          "Wile E. Coyote vs. Road Runner recopilación | Vol. 7",
          "1 Hour Tweety & Sylvester recopilación | Vol. 8",
          "Classic Wile E. Coyote & Road Runner recopilación | Vol. 8",
          "Classic Tweety Bird & Sylvester recopilación | Vol. 9",
          "Classic Wile E. Coyote & Road Runner recopilación | Vol. 9",
          "Classic Wile E. Coyote vs Road Runner recopilación | Vol. 9",
          "Wile E. Coyote vs Road Runner capítulos completos | Vol. 10",
          "Classic Wile E. Coyote vs Road Runner capítulos completos | Vol. 11",
          "Classic Wile E. Coyote vs Road Runner capítulos completos | Vol. 12",
          "Wile E. Coyote vs Road Runner capítulos completos | Vol. 13",
          "Wile E. Coyote vs Road Runner Episodes recopilación | Vol. 14"
        ]
      },
      {
        "nombre": "Looney Tunes de los años 30 (inglés, HD)",
        "idioma": [
          "en"
        ],
        "soporte": "35 mm",
        "calidad": "Bosko y los primeros cortos",
        "tipo": "archive",
        "ids": [
          "s-01-e-05.-the-booze-hangs-high-bosko-4-hd"
        ],
        "minMB": 5
      }
    ]
  },
  {
    "id": "fly-dragon-quest",
    "portada": "https://i.ytimg.com/vi/WzCvUhd2uMo/hqdefault.jpg",
    "emision": 1993,
    "titulo": "Fly",
    "original": "Dragon Quest: Dai no Daibōken",
    "anyo": 1991,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Fly capítulo completo castellano"
      }
    ]
  },
  {
    "id": "fraggle-rock",
    "emision": 1984,
    "portada": "https://i.ytimg.com/vi/9mQ_Im0MBlg/hqdefault.jpg",
    "titulo": "Fraggle Rock",
    "original": "Fraggle Rock",
    "anyo": 1983,
    "pais": "Canadá · Reino Unido · Estados Unidos",
    "estudio": "Jim Henson Company",
    "sinopsis": "Los Fraggles viven en sus cuevas cantando y jugando, entre los Curris, que no paran de construir, y los Gorgs, los gigantes de arriba. Las marionetas de Jim Henson.",
    "fuentes": [
      {
        "nombre": "Serie completa en castellano",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "35 capítulos",
        "tipo": "youtube-videos",
        "ids": [
          "9mQ_Im0MBlg",
          "ZTbi5MPyeGk",
          "jMpN2wQrL1U",
          "noVlx5nOVOQ",
          "68wo-x29RBU",
          "j9vEZJPzBCk",
          "t2US3ez8BB4",
          "Mhib9UQY4aY",
          "LXIhlRCQoLo",
          "DPFANmngoi4",
          "9qLnuIAh7LA",
          "Qh54IoHtdhg",
          "zxoUWISp6Bw",
          "-ixUcwR-Uy4",
          "bu7qMDTzpkI",
          "CbJifpgOCGg",
          "VWR9Y7qt1i0",
          "9And8dDLwQY",
          "CxBuC-2v5bI",
          "yGBcGQhoi08",
          "_e0cnm-_-vM",
          "731gK3H7PKg",
          "3AoFQr9FI5I",
          "WeMcvCor4Jo",
          "Of4iwTpnsdg",
          "TNh1quk0EhY",
          "KH2pFBQoozE",
          "UKbCTMwVbL8",
          "zq9jzdbhilg",
          "wd7IHUB8Rbs",
          "MUzUAt4Xge0",
          "dzSHYmKBIBA",
          "AurmN0QpDXo",
          "lWDpdbGXRY0",
          "MLxpBdzW3Ck"
        ],
        "titulos": [
          "Fraggle Rock - Al principio - Episodio 1",
          "⭐️ Everything you'll find in THE CURIOSITY CORNER │ With 𝓐 ٭𝓜 ٭⭐ a.m. officialaccount",
          "Fraggle Rock - Dudo and the Goris - Episode 2",
          "Fraggle Rock - Let the Water Run - Episode 3",
          "Fraggle Rock - You Can't Do That Without a Hat - Episode 4",
          "Fraggle Rock - Thirty Minutes Workday - Episode 5",
          "Fraggle Rock - The Convincing John - Episode 6",
          "Fraggle Rock - Quiero ser tú - Episodio 7",
          "Fraggle Rock - El terrible túnel - Episodio 8",
          "Fraggle Rock - El tesoro perdido de los Fraggle - Episodio 9",
          "Fraggle Rock - No llores por la leche derramada - Episodio 10",
          "Fraggle Rock - The Perfect Moment - Episode 11",
          "Fraggle Rock - El dedo de luz - Episodio 12",
          "Fraggle Rock - Te queremos Dudo - Episodio 13",
          "Fraggle Rock - The Challenge - Episode 14",
          "Fraggle Rock - No me importa - Episodio 15",
          "Fraggle Rock - Atrapar la luna - Episodio 16",
          "Fraggle Rock - Rescue Team - Episode 17",
          "Fraggle Rock - The Minstrels - Episode 18",
          "Fraggle Rock - La gran escasez de rábanos - Episodio 19",
          "Fraggle Rock - La trampa del jardín - Episodio 20",
          "Fraggle Rock - Gobo's Discoveries - Episode 21",
          "Fraggle Rock - The Funeral of Muzzy - Episode 22",
          "Fraggle Rock - La bestia de la roca azul - Episodio 23",
          "Fraggle Rock - Una nueva basura en la ciudad - Episodio 24",
          "🎮 TODOS los personajes de la saga STREET FIGHTER",
          "🎮 ALL the characters from the MORTAL KOMBAT saga",
          "🎮 ALL characters in the TEKKEN saga",
          "🎮 COMPLETE METAL GEAR HISTORY │ Chronology │ Hideo Kojima",
          "📖 La divina comedia de Dante Alighieri │ COMPLETA",
          "🌏 Mark Antony and Cleopatra",
          "🌏 Leonardo Torres Quevedo │ Inventor │ Mathematician │ Engineer",
          "🎥 ALL DC movies and series that exist │ GUIDE",
          "🎥 TODAS las películas y series MARVEL que existen │ GUÍA",
          "🎥 5 Películas románticas ❤️ para ver en pareja │ parte 2"
        ],
        "lista": "PLyq8RHRc3jNgMVBPL8UMnczVVLD1d00Tl"
      }
    ]
  },
  {
    "id": "gi-joe",
    "portada": "https://i.ytimg.com/vi/Xw1NtW8BX2g/hqdefault.jpg",
    "emision": 1987,
    "titulo": "G.I. Joe",
    "original": "G.I. Joe: A Real American Hero",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Temporada completa (YouTube · Recuerdos Animados y Series)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "63 capítulos",
        "tipo": "youtube-lista",
        "id": "PLS2kNQdKyUzra1OYQC9TeiwNVwE7tVv1e"
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "G.I. Joe capítulo completo castellano"
      }
    ]
  },
  {
    "id": "garfield",
    "portada": "https://i.ytimg.com/vi/UDuqXbunCvc/hqdefault.jpg",
    "emision": 1991,
    "titulo": "Garfield y sus amigos",
    "original": "Garfield and Friends",
    "anyo": 1988,
    "fuentes": [
      {
        "nombre": "Serie completa (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "121 capítulos",
        "tipo": "youtube-videos",
        "lista": "PLyVu00AVMeGHq5PrURlI1L5e6SZ2yFFrR",
        "ids": [
          "UDuqXbunCvc",
          "VvzhTv31O7E",
          "YGq4PBC7Tcc",
          "MgYvtQ6op3s",
          "pDdr9L1uQgM",
          "blkLQ1_OArA",
          "ShaLhiQuXHg",
          "vO7lTKm6nnM",
          "Ja2SMkWWAq8",
          "xehMXgUKtzE",
          "XWlIQK4Al7Q",
          "-Qi9sX4AAHs",
          "dHKKKnkKOUI",
          "IYYDFewJEcU",
          "2899YSbCf14",
          "mDlJVpIULQI",
          "OFRLaM3MKxw",
          "OMtdqo1F10w",
          "dvsgpBL4fKc",
          "Zao550iY3so",
          "nnGF7Slj7mU",
          "9vfo04Q586M",
          "rYpaHenyKl8",
          "cb1Mqn91kHo",
          "E7lnLru9G9E",
          "5CSVbx_ROHg",
          "nlSVwIjQsIg",
          "COpHLwLnqg8",
          "YbzmZIo_q6w",
          "rqfPRFc3irY",
          "-OPZQn2XzMU",
          "21V_AUnDHgA",
          "sz5SHq7R9Bs",
          "b1PDZ2mmYMg",
          "ERko_I_R6x0",
          "e00ew5WUUUg",
          "qyneMgJQFZ0",
          "cOCrIr3gpGg",
          "7V3SftH8zv8",
          "ENwpGDzSaok",
          "fDYcKxAawU8",
          "Nc-NlNzqRgo",
          "IrbJ62MayoY",
          "srtuwiylxsg",
          "uR3pfGWSBzM",
          "M1mGhzzemZ8",
          "TrfqAF0Chuk",
          "alIJKz6weS4",
          "vuDua_zZg44",
          "ao73JWMR-vY",
          "PcDuEf7COec",
          "jefbguTFADw",
          "i3YcPKWdIJI",
          "e4oUju9VI3w",
          "vo3lvijEymw",
          "rSU-NzHgVQE",
          "uDzfy85FTPg",
          "KVqSF4-Rkko",
          "EGB4ySxPiAs",
          "kOcM_2mHxTo",
          "HNGGCFo_QoA",
          "yoXzpy8LquY",
          "UWTjSScAS40",
          "gUyntsk5lx0",
          "gJaoJ5XTsv0",
          "BW9ABd_G-3g",
          "Q8lcZPqwEAU",
          "HAmEHjZFgoc",
          "gPkzhpD7DSU",
          "MQUNKQ1bH9E",
          "Hh30LFCwEqc",
          "bTxeRXFkHVk",
          "KK55MzjGErg",
          "EoMOqsZKO5k",
          "oOtbdC5FnxU",
          "_5GTgyqfJ2A",
          "583mrd-2lec",
          "dLSQam9MnCM",
          "2c3BYwfn3CM",
          "gVw7CCGUSmw",
          "1ad_KOQNvjM",
          "MkRxckSY0EQ",
          "qZth2pB44cY",
          "dRfSoX1u4EI",
          "Azw5XbeX3DA",
          "vxILDIsc4U8",
          "9DIH90kVAW4",
          "HUmDqgyvWzs",
          "_xjfRSi7wcY",
          "ufU6SPlMr-Y",
          "pvAWt6TToGk",
          "WEP2BlY1UPs",
          "g6Uej8JPbTg",
          "kWvZ1VgPjac",
          "JxFfohj97Lw",
          "PPpy1wicITY",
          "eFk8846MtlM",
          "P0L5aeuqI4I",
          "i1VgSLFQ47c",
          "wgM9WK7aUz4",
          "WWueNkuHcuo",
          "F21JSm45QWc",
          "oKArIyyiswE",
          "xTw-ZuZyB4Y",
          "bmenycR2V-E",
          "aUNEGPS3cIk",
          "t6dcqOGC7Cc",
          "VOzRofEhRW0",
          "YB5VO0KsJS0",
          "xdtOUm1fozw",
          "XyjjGdg3G-A",
          "uloET_JzyoA",
          "Mxe_vcSdwTw",
          "3bs7hT5xdqc",
          "l3AUqEhjQP0",
          "kGIflperNFY",
          "r7pFLZgmYQ8",
          "5klSxIdusKA",
          "Jggwy1uXFNE",
          "XXft8eE9Mrk",
          "5S_EySQeHTs"
        ],
        "titulos": [
          "(E001 Lat) - Garfield Y Sus Amigos - Paz Y Tranquilidad",
          "(E002 Lat) - Garfield Y Sus Amigos - Caja De Fantasía",
          "(E003 Lat) - Garfield Y Sus Amigos - Noche De Pesadillas",
          "(E004 Lat) - Garfield Y Sus Amigos - Gato Asustado",
          "(E005 Lat) - Garfield Y Sus Amigos - Garfield Se Cambia De Casa",
          "(E006 Lat) - Garfield Y Sus Amigos - Crisis De Identidad",
          "(E007 Lat) - Garfield Y Sus Amigos - Sobrepeso",
          "(E008 Lat) - Garfield Y Sus Amigos - Fiebre En La Cabaña",
          "(E009 Lat) - Garfield Y Sus Amigos - El Show De Binky",
          "(E010 Lat) - Garfield Y Sus Amigos - Perrito Mágico",
          "(E011 Lat) - Garfield Y Sus Amigos - El Mejor De Todos",
          "(E012 Lat) - Garfield Y Sus Amigos - La Capa Vengadora",
          "(E013 Lat) - Garfield Y Sus Amigos - No Te Olvides De Mí",
          "(E014 Lat) - Garfield Y Sus Amigos - Invitado De Piedra",
          "(E015 Lat) - Garfield Y Sus Amigos - Rip Van Cuchito",
          "(E016 Lat) - Garfield Y Sus Amigos - El Gran Escape",
          "Garfield y sus amigos Capitulo 17 latino",
          "(E018 Lat) - Garfield Y Sus Amigos - Del Helecho Al Techo",
          "(E019 Lat) - Garfield Y Sus Amigos - La Leyenda Del Lago",
          "(E020 Lat) - Garfield Y Sus Amigos - Binky Queda Despedido",
          "(E021 Lat) - Garfield Y Sus Amigos - La Dimensión Lasagna",
          "Garfield y sus amigos Capitulo 22 latino",
          "Garfield y sus amigos Capitulo 23 latino",
          "Garfield y sus amigos Capitulo 24 latino",
          "Garfield y sus amigos Capitulo 25 latino",
          "Garfield y sus amigos Capitulo 26 latino",
          "Garfield y sus amigos Capitulo 27 latino",
          "Garfield y sus amigos Capitulo 28 latino",
          "Garfield y sus amigos Capitulo 29 latino",
          "Garfield y sus amigos Capitulo 30 latino",
          "Garfield y sus amigos Capitulo 31 latino",
          "Garfield y sus amigos Capitulo 32 latino",
          "Garfield y sus amigos Capitulo 33 latino",
          "Garfield y sus amigos Capitulo 34 latino",
          "Garfield y sus amigos Capitulo 35 latino",
          "Garfield y sus amigos Capitulo 36 latino",
          "Garfield y sus amigos Capitulo 37 latino",
          "Garfield y sus amigos Capitulo 38 latino",
          "Garfield y sus amigos Capitulo 39 latino",
          "(E040 Lat) - Garfield Y Sus Amigos - Asalto Aereo",
          "(E041 Lat) - Garfield Y Sus Amigos - Astrogato",
          "(E042 Lat) - Garfield Y Sus Amigos - Crucero Del Placer",
          "(E043 Lat) - Garfield Y Sus Amigos - Documentos Para Una Historia",
          "(E044 Lat) - Garfield Y Sus Amigos - Juego Limpio",
          "(E045 Lat) - Garfield Y Sus Amigos - Binky Sin Trabajo Otra Vez",
          "(E046 Lat) - Garfield Y Sus Amigos - El Regreso De Los Osos Amigosos",
          "(E047 Lat) - Garfield Y Sus Amigos - Hecho Para Rey",
          "(E048 Lat) - Garfield Y Sus Amigos - El Sabueso De Los Bonachon",
          "(E049 Lat) - Garfield Y Sus Amigos - Odicitos De Oro Y Los Tres Gatos",
          "(E050 Lat) - Garfield Y Sus Amigos - El Conde Lasagna",
          "(E051 Lat) - Garfield Y Sus Amigos - El Felino Felón",
          "(E052 Lat) - Garfield Y Sus Amigos - Jon El Disc Jockey",
          "(E053 Lat) - Garfield Y Sus Amigos - Mundo Maravilloso",
          "(E054 Lat) - Garfield Y Sus Amigos - Gato Al Agua",
          "(E055 Lat) - Garfield Y Sus Amigos - Ve Por El Bastón",
          "(E056 Lat) - Garfield Y Sus Amigos - Pueden Ocurrir Errores",
          "(E057 Lat) - Garfield Y Sus Amigos - Choque De Estrellas",
          "(E058 Lat) - Garfield Y Sus Amigos - Mu, Dice La Vaca",
          "(E059 Lat) - Garfield Y Sus Amigos - Intento Y Fracaso",
          "(E060 Lat) - Garfield Y Sus Amigos - La Leyenda De Cactus Júpiter",
          "(E061 Lat) - Garfield Y Sus Amigos - Sinopsis Ruidosas",
          "(E062 Lat) - Garfield Y Sus Amigos - El Felino Frankenstein",
          "(E063 Lat) - Garfield Y Sus Amigos - Gatito Polar",
          "(E064 Lat) - Garfield Y Sus Amigos - La Noche Del Lavaseco Vivo",
          "(E065 Lat) - Garfield Y Sus Amigos - Trampa De Velocidad",
          "(E066 Lat) - Garfield Y Sus Amigos - El Poder De La Mente",
          "(E067 Lat) - Garfield Y Sus Amigos - El Jugador Galáctico",
          "(E068 Lat) - Garfield Y Sus Amigos - Las Aventuras De Un Bebé",
          "(E069 Lat) - Garfield Y Sus Amigos - Odie, Robot 2",
          "(E070 Lat) - Garfield Y Sus Amigos - Problemas Garantizados",
          "(E071 Lat) - Garfield Y Sus Amigos - El Ídolo De ID",
          "(E072 Lat) - Garfield Y Sus Amigos - La Patrulla De Pizzas",
          "(E074 Lat) - Garfield Y Sus Amigos - Dibujos Automáticamente Animados",
          "(E073 Lat) - Garfield Y Sus Amigos - Lejos Del Dulce Hogar",
          "(E075 Lat) - Garfield Y Sus Amigos - El Gran Timador",
          "(E076 Lat) - Garfield Y Sus Amigos - Sobre Gustos No Hay Dieta",
          "(E077 Lat) - Garfield Y Sus Amigos - Un Primo Campesino",
          "(E078 Lat) - Garfield Y Sus Amigos - Renovación De Terror",
          "(E079 Lat) - Garfield Y Sus Amigos - Garfield Y Su Concurso",
          "(E080 Lat) - Garfield Y Sus Amigos - El Tribunal Gatuno",
          "(E081 Lat) - Garfield Y Sus Amigos - Lucha Desigual",
          "(E082 Lat) - Garfield Y Sus Amigos - Simpatía Por Agasajos",
          "(E083 Lat) - Garfield Y Sus Amigos - El Gran Deseo De Odie",
          "(E084 Lat) - Garfield Y Sus Amigos - El Muñeco Peligroso",
          "(E085 Lat) - Garfield Y Sus Amigos - La Peor Pizza En La Historia De La Humanidad",
          "(E086 Lat) - Garfield Y Sus Amigos - Los Gatos también Lloran",
          "(E087 Lat) - Garfield Y Sus Amigos - Algo Me Suena Mal",
          "(E088 Lat) - Garfield Y Sus Amigos - Los Asustafantasmas",
          "(E089 Lat) - Garfield Y Sus Amigos - Samuel, El Supersónico",
          "(E090 Lat) - Garfield Y Sus Amigos - Vacaciones Para El Cerebro",
          "(E091 Lat) - Garfield Y Sus Amigos - Gatos Inventores",
          "(E092 Lat) - Garfield Y Sus Amigos - Jon, El Bárbaro",
          "(E093 Lat) - Garfield Y Sus Amigos - Un Vecino Fastidioso",
          "(E094 Lat) - Garfield Y Sus Amigos - La Conspiración Canina",
          "(E095 Lat) - Garfield Y Sus Amigos - Una Póliza Muy Segura",
          "(E096 Lat) - Garfield Y Sus Amigos - La Dulce Flauta De Jamelin",
          "(E097 Lat) - Garfield Y Sus Amigos - Trabajo Para Floyd",
          "(E098 Lat) - Garfield Y Sus Amigos - El Doctor Jekyll Y El Señor Ratón",
          "(E099 Lat) - Garfield Y Sus Amigos - Romance Y Desastre",
          "(E100 Lat) - Garfield Y Sus Amigos - Camino A La Fama",
          "(E101 Lat) - Garfield Y Sus Amigos - El Juego Del Castillo Encantado",
          "(E102 Lat) - Garfield Y Sus Amigos - Extraviado Y Apreciado",
          "(E103 Lat) - Garfield Y Sus Amigos - El Garfield Musical",
          "(E104 Lat) - Garfield Y Sus Amigos - Héroes Y Horrores",
          "(E105 Lat) - Garfield Y Sus Amigos - El Tercer Episodio De Penélope",
          "(E106 Lat) - Garfield Y Sus Amigos - Cambio De Personlaidad",
          "(E107 Lat) - Garfield Y Sus Amigos - La Leyenda De Johnny Ambrosía",
          "(E108 Lat) - Garfield Y Sus Amigos - Un Asunto De Conciencia",
          "(E109 Lat) - Garfield Y Sus Amigos - Mi Bello Felino",
          "(E110 Lat) - Garfield Y Sus Amigos - El Gato Con Zapatillas Deportivas",
          "(E111 Lat) - Garfield Y Sus Amigos - Comportamiento Modelo",
          "(E112 Lat) - Garfield Y Sus Amigos - El Gato De Sus Sueños",
          "(E113 Lat) - Garfield Y Sus Amigos - El Ratón Actor",
          "(E114 Lat) - Garfield Y Sus Amigos - Los Deberes De Un Gato",
          "(E115 Lat) - Garfield Y Sus Amigos - La Selva Suburbana",
          "(E116 Lat) - Garfield Y Sus Amigos - Un Ratón Confundido",
          "(E117 Lat) - Garfield Y Sus Amigos - El Pirata Aguamala",
          "(E118 Lat) - Garfield Y Sus Amigos - Alí Gato",
          "(E119 Lat) - Garfield Y Sus Amigos - Risas Envasadas",
          "(E120 Lat) - Garfield Y Sus Amigos - Anfitriona Del Terror",
          "(E121 Lat) - Garfield Y Sus Amigos - Bonachón, El Invencible"
        ]
      }
    ]
  },
  {
    "id": "gravity-falls",
    "emision": 2012,
    "portada": "https://i.ytimg.com/vi/ctrzktXm5Kw/hqdefault.jpg",
    "titulo": "Gravity Falls",
    "original": "Gravity Falls",
    "anyo": 2012,
    "pais": "Estados Unidos",
    "estudio": "Disney Television Animation",
    "fuentes": [
      {
        "nombre": "Capítulos en partes (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "47 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLctu_t5fR-ZRW4MZPq5ql10OA1YYqoLge",
        "ids": [
          "ctrzktXm5Kw",
          "4x1_0pk2OAY",
          "4iva46AiI1w",
          "Utkqq0Xvaqc",
          "nP9HrIOuJf8",
          "vluu14dDLng",
          "7e0OqzDmM1M",
          "nbDSdJ7l7PY",
          "C2ZOsmK5dlE",
          "LriJ_WkUIYc",
          "2UzTYNW-5_Q",
          "oNBFbfinW5Y",
          "RztYSwiG-8Q",
          "9o7nNWIU_cE",
          "ALXLV3OFGW4",
          "Y528IDCv0XA",
          "iIogkJjaf8Q",
          "AnKYV4LARAY",
          "XhSvyZudbUc",
          "gni7iYn8fpY",
          "3BC2npPrKHY",
          "W1M5S-a2ED8",
          "pfb2ysTWZXg",
          "ep8424X9BqU",
          "AiC-z3Y44Gs",
          "fk9V63f-_7I",
          "2zJy1n3ZdnA",
          "4gOB6zSCGAo",
          "xgZNQFwwHe4",
          "mUUN8WtUZAs",
          "zbtmCRQAE3s",
          "l3RVzy6muaY",
          "ftYcpYfe-i4",
          "OjkrravsCx4",
          "HBDgYVRsTWc",
          "9OOttOnaBrM",
          "iM75fqPvipA",
          "qi15SULO2J0",
          "jCieAb930_U",
          "rkfCKvNjLFc",
          "OytNEYXB9rM",
          "UQpHj0RPXjQ",
          "9XI8eTUmxGY",
          "GQIDH5WMRCg",
          "D3KzDeU_HWg",
          "56Ah5cWhvvA",
          "9o7nNWIU_cE"
        ],
        "titulos": [
          "CAPITULO 1 PARTE 1",
          "Gravity falls un verano de misterios temporada 1 capítulo 1 parte 2",
          "Gravity falls un verano de misterios temporada 1 capítulo 1 parte 3",
          "Gravity falls un verano de misterios temporada 1 capítulo 1 parte 4",
          "Gravity falls un verano de misterios temporada 1 capítulo 1 parte 5",
          "Gravity falls un verano de misterios temporada 1 capítulo 1 parte 6",
          "Gravity falls un verano de misterios temporada 1 capítulo 1 parte 7",
          "Gravity falls un verano de misterios temporada 1 capítulo 2 parte 1",
          "Gravity Falls Season 1 Episode 2 Part 2",
          "Gravity falls un verano de misterios temporada 1 capítulo 2 parte 3",
          "Gravity falls un verano de misterios temporada 1 capítulo 2 parte 4",
          "Gravity falls un verano de misterios temporada 1 capítulo 2 parte 5",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 1  Parte 1",
          "Gravity Falls A Summer of Mystery Season 2 Episode 1 Part 2",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 1  Parte 3",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 1  Parte 4",
          "Gravity Falls A Summer of Mystery Season 2 Episode 1 Part 5",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 2  Parte 1 1",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 2  Parte 2",
          "Gravity Falls A Summer of Mystery Season 2 Episode 2 Part 3",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 2  Parte 4",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 2  Parte 5",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 2  Parte 6",
          "Gravity Falls 2 Temporada capitulo 4 parte 1",
          "Gravity Falls 2 Temporada capitulo 4 parte 2",
          "Gravity Falls 2 Temporada capitulo 4 parte 3",
          "Gravity Falls 2 Temporada capitulo 4 parte 4",
          "Gravity Falls 2 Temporada capitulo 4  Parte 6",
          "Gravity Falls 2 Temporada capitulo 4  Parte 7",
          "Gravity Falls 2 Temporada capitulo 4  Parte 8",
          "Gravity Falls Season 2 Puppet Show",
          "Gravity Falls★ (The Mystery of the Northeast Mansion Part 2)★",
          "Gravity Falls: The Mystery of the Northeast Mansion Part 3",
          "Gravity falls el mistero de la mansion noreste parte 4",
          "Gravity Falls★ (The Mystery of the Northwest Mansion Part 5)★",
          "Gravity Falls Northwest Mansion Mystery Part 6",
          "Gravity falls él misterio de la mansión noroeste parte 8",
          "Gravity Falls: The Mystery of the Northwest Mansion",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 11   Parte 1",
          "GRAVITY FALLS || EPISODIO 13/2 || 1 PARTE || ESPAÑOL LATINO",
          "Lip si gravity fall(1)",
          "Gravity Falls Season 2 Episode 14 Part 1",
          "Gravity Falls Season 2 Episode 14 Part 2",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 14   Parte 3",
          "Gravity Falls: A Summer of Mystery Season 2 Episode 14 Part 4",
          "Gravity Falls   Un Verano De Misterio Temporada 2 Capitulo 14   Parte 5",
          "Gravity Falls A Summer of Mystery Season 2 Episode 1 Part 2"
        ]
      }
    ]
  },
  {
    "id": "he-man",
    "portada": "https://i.ytimg.com/vi/anrLcTAhX_8/hqdefault.jpg",
    "emision": 1985,
    "titulo": "He-Man y los Masters del Universo",
    "original": "He-Man and the Masters of the Universe",
    "anyo": 1983,
    "fuentes": [
      {
        "nombre": "Capítulos completos (canal oficial He-Man en Español)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "393 vídeos",
        "tipo": "youtube-lista",
        "id": "PLCukPGWOlhyet3bs_fq60dPZ8tuvajGYA"
      },
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "2 capítols",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ8FwjCLXGpi3gl1HgHmKOUQ"
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "He-Man y los Masters del Universo capítulo completo castellano"
      }
    ]
  },
  {
    "id": "heidi",
    "portada": "https://i.ytimg.com/vi/K-_frOldgTs/hqdefault.jpg",
    "emision": 1975,
    "titulo": "Heidi",
    "original": "Arupusu no Shōjo Haiji",
    "anyo": 1974,
    "fuentes": [
      {
        "nombre": "Heidi Temporada 1 Serie Completa Castellano (YouTube · Miguel Lozoya López)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLOC8qjJ4-6Tfa4ZzOZYhJnDvfQr_rqCfn"
      },
      {
        "nombre": "Doblatge valencià/català (YouTube · IbunkaTV)",
        "idioma": [
          "va"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLtPSkXMpJJlO0-LYeQ_fpBwuD_RlP2kKm"
      },
      {
        "nombre": "DVD España (discos sueltos)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "tipo": "archive-busqueda",
        "q": "identifier:heidi-dvd-*",
        "nota": "Se buscan solos los discos que haya subidos."
      },
      {
        "nombre": "Serie completa (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "51 vídeos",
        "tipo": "youtube-videos",
        "lista": "PL3jo1fxawQe4UGmkZQwxrg5dwVWfOpTa0",
        "ids": [
          "CDdObTrRfVY",
          "1kLqkgtOY2I",
          "_eFQGuJkFik",
          "aiAQJqtebG8",
          "nHQU6V-V8J4",
          "GqD3gZV3xCE",
          "B1IK6B81IBA",
          "WNzkrhVlddI",
          "jYKI_kfvIUc",
          "p4waw0wXA8Y",
          "WpH2v1lBMqo",
          "KuWP-ZY3yck",
          "deFuZYJa27Q",
          "ILv1nuYP6Zc",
          "mB9-GG-pQDc",
          "MvPKu3tlT5s",
          "1Mw9AUGmZk0",
          "36tct2CiQV4",
          "0iK0gQqC99U",
          "XQXECGj0JRk",
          "s6USasqZUB0",
          "733zndRi_80",
          "iMn5j07FwUI",
          "koAyfezDGKU",
          "FvIQywUBTxg",
          "l0n1S8vk038",
          "xheO1sWLiQI",
          "Fo1avF0xW7I",
          "PiLgq40DkJs",
          "CGKFhs1rKjU",
          "HEDVG6-TZcQ",
          "XQXeIvqWIVE",
          "K9n3yz_vKMQ",
          "BvxJ0jIRQ2o",
          "-OTF9CRuIxg",
          "c14y86R1OAU",
          "eTp4Qt40J_I",
          "WwMkfaRAZWk",
          "U_Ue9U9ldqs",
          "2APdaxWxpJo",
          "j53dvNIXP8c",
          "szsJjwABCic",
          "Fm4Y8hnZyH8",
          "5VMEC7F-ZKk",
          "6GxfXA6uuok",
          "IggDvFNjVko",
          "0hBUguIX32c",
          "v8gIBiI18Zs",
          "O_YfqA4V0sg",
          "-1J7eJGf4aU",
          "IPqWP8up-fQ"
        ],
        "titulos": [
          "Heidi Capitulo 1 Latino",
          "Heidi Capitulo 2 Latino",
          "Heidi Capitulo 3 Latino",
          "Heidi Capitulo 4 Latino",
          "Heidi Capitulo 5 Latino",
          "Heidi Capitulo 6 Latino",
          "Heidi capitulo 8 latino",
          "Heidi Capitulo 9 Latino",
          "Heidi Capitulo 10 Latino",
          "Heidi Capitulo 11 Latino",
          "Heidi capitulo 12 latino",
          "Heidi Capitulo 13 Latino",
          "Heidi Capitulo 14 Latino",
          "Heidi Capitulo 15 Latino",
          "Heidi Capitulo 16 Latino",
          "Heidi Capitulo 17 Latino",
          "Heidi Capitulo 18 Latino",
          "Heidi Capitulo 19 Latino",
          "Heidi Capitulo 20 Latino",
          "Heidi Capitulo 21 Latino",
          "Heidi Capitulo 22 Latino",
          "Heidi Capitulo 23 Latino",
          "Heidi Capitulo 24 Latino",
          "Heidi Capitulo 25 Latino",
          "Heidi Capitulo 26 Latino",
          "Heidi Capitulo 27 Latino",
          "Heidi Capitulo 28 Latino",
          "Heidi Capitulo 29 Latino",
          "Heidi Capitulo 30 Latino",
          "Heidi Capitulo 31 Latino",
          "Heidi Capitulo 32 Latino",
          "Heidi Capitulo 33 Latino",
          "Heidi Capitulo 34 Latino",
          "Heidi Capitulo 35 Latino",
          "Heidi Capitulo 36 Latino",
          "Heidi Capitulo 37 Latino",
          "Heidi Capitulo 38 Latino",
          "Heidi Capitulo 39 Latino",
          "Heidi Capitulo 40 Latino",
          "Heidi Capitulo 41 Latino",
          "Heidi Capitulo 42 Latino",
          "Heidi Capitulo 43 Latino",
          "Heidi Capitulo 44 Latino",
          "Heidi Capitulo 45 Latino",
          "Heidi Capitulo 46 Latino",
          "Heidi Capitulo 47 Latino",
          "Heidi Capitulo 48 Latino",
          "Heidi Capitulo 49 Latino",
          "Heidi Capitulo 50 Latino",
          "Heidi Capitulo 51 Latino",
          "Heidi Capitulo 52 Latino Final"
        ]
      }
    ]
  },
  {
    "id": "hipo-tomas",
    "emision": 1986,
    "titulo": "Hipo i Tomàs",
    "original": "Kaiketsu Tamagon",
    "anyo": 1972,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Hipo i Tomàs català capítol"
      }
    ]
  },
  {
    "id": "historia-catalunya",
    "emision": 1988,
    "titulo": "Història de Catalunya",
    "anyo": 1988,
    "fuentes": [
      {
        "nombre": "Història de Catalunya (Dragui)",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "calidad": "39 capítols",
        "tipo": "archive",
        "ids": [
          "historia-de-catalunya-1x-39-un-poble-en-marxa-webrip-catala-mecanoscrit.cat"
        ]
      },
      {
        "nombre": "Història de Catalunya d'en Dragui (YouTube)",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-lista",
        "id": "PLj8Meb1kzambwr1corfyPCyTA4baebjGq"
      }
    ]
  },
  {
    "id": "sandybell",
    "emision": 1985,
    "titulo": "Hola! Sandybell",
    "original": "Hello! Sandybell",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "DVD (castellano)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVDRemux, 47 capítulos",
        "tipo": "archive",
        "ids": [
          "hello-sandybell-1981-dvdremux"
        ]
      }
    ]
  },
  {
    "id": "inspector-gadget",
    "caratula": "https://iiif.archive.org/image/iiif/3/coleccion-de-caratula-de-vhs-beta%2FINSPECTOR_GADGET_VHS.JPG/full/420,/0/default.jpg",
    "portada": "https://i.ytimg.com/vi/RNG0f8t7VB0/hqdefault.jpg",
    "emision": 1985,
    "titulo": "Inspector Gadget",
    "anyo": 1983,
    "fuentes": [
      {
        "nombre": "Capítulos (La Filmoteca)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "82 capítulos",
        "tipo": "youtube-videos",
        "lista": "PLvYBBKWmrGw52E2ZPLDB5hKNbnKcbOV8Z",
        "ids": [
          "wm9WH0sIvos",
          "jiAP2zE1nc4",
          "7g1AcrXJjCY",
          "b3jdYEXe7Ws",
          "IAgVnPYpDtg",
          "q6JVBfGkkRE",
          "k-MqozfPpBQ",
          "0vmdPBs0qpk",
          "TPQ5osT3KdQ",
          "ftRqMnVvHfI",
          "9K1-Z7Cpc0g",
          "RREIY4F6Zhg",
          "sAM0ZKM8uxE",
          "D2NYhcK1_3k",
          "KHKYGZZLTPk",
          "62gREw1hB0U",
          "E_RhPEJvZA0",
          "ltnzMyoA4cM",
          "zb7t2suSpuo",
          "JWkJM2vMg34",
          "WzX6wqjKwms",
          "xpMw77mk_HY",
          "yhKr_xtYNoo",
          "8PalA76glU0",
          "vAdQZGrtDlo",
          "oUy-uR0Ib30",
          "udMbwjqLa-Y",
          "8SOlrpd2BIs",
          "hpuZ-AQdEDo",
          "BZ5sFsrXKA4",
          "lZld2y6pKgI",
          "wzsRN72pWBI",
          "u16ohPFfjag",
          "24O7ft1k0hE",
          "yPL3NKhL6do",
          "4nRfuJQ8D0U",
          "UOoMzxuUzGQ",
          "1yoUHgXa4zk",
          "2WWS5duFlQE",
          "d7nE2gkutBY",
          "sFmNG4hXHOU",
          "MDUtVz_T1Pw",
          "os-W66AhQdk",
          "zJdC8lJNqqA",
          "qmcxvlyXPxE",
          "jBS72bcVQMs",
          "rmUWjfrGc_g",
          "-Qo622oymLI",
          "veIWqk6OwFM",
          "s5WnA7WiIls",
          "HDWavlMYxec",
          "2d708uI1dgQ",
          "6hMKaV56jlg",
          "6Qys1qLsbhA",
          "li_4wQoX2Lc",
          "c2l6sqqchyE",
          "HgoOwU1ee-I",
          "hfIT_m-lU1k",
          "Sb-X8FzuTAA",
          "4WXuzXZhk_c",
          "kgrnecGLIFo",
          "ERLOu1YffRM",
          "W49PbR97LSk",
          "Nhmwu5JZ_k4",
          "7GUAygf84O4",
          "ISZEvwMTRKs",
          "Xqw5ibrIhMI",
          "Vt7jBBraYoI",
          "zurTOXHRdAs",
          "rhNQ6pkDPjI",
          "h3FeoFt-AOI",
          "Nyl-E-xYaWw",
          "qHILrmknimw",
          "Lyp8Fbkoiys",
          "OPNFHBuW4pU",
          "DmlC2G_v0Po",
          "7SxT2isyzqE",
          "_wUhBND6bug",
          "W7tZpUw0YGY",
          "X4sNVa_eq9A",
          "ZFy63GbmDRQ",
          "eDCW3I90UfY"
        ],
        "titulos": [
          "El Inspector Gadget 1x01",
          "El Inspector Gadget 1x02",
          "El Inspector Gadget 1x03",
          "El Inspector Gadget 1x04",
          "El Inspector Gadget 1x05",
          "El Inspector Gadget 1x06",
          "El Inspector Gadget 1x07",
          "El Inspector Gadget 1x08",
          "El Inspector Gadget 1x09",
          "El Inspector Gadget 1x10",
          "El Inspector Gadget 1x11",
          "El Inspector Gadget 1x12",
          "El Inspector Gadget 1x13",
          "El Inspector Gadget 1x14",
          "El Inspector Gadget 1x15",
          "El Inspector Gadget 1x16",
          "El Inspector Gadget 1x17",
          "El Inspector Gadget 1x18",
          "El Inspector Gadget 1x19",
          "El Inspector Gadget 1x20",
          "El Inspector Gadget 1x21",
          "El Inspector Gadget 1x22",
          "El Inspector Gadget 1x23",
          "El Inspector Gadget 1x24",
          "El Inspector Gadget 1x25",
          "El Inspector Gadget 1x26",
          "El Inspector Gadget 1x27",
          "El Inspector Gadget 1x28",
          "El Inspector Gadget 1x29",
          "E Inspector Gadget 1x30",
          "El Inspector Gadget 1x31",
          "El Inspector Gadget 1x32",
          "El Inspector Gadget 1x33",
          "El Inspector Gadget 1x34",
          "El Inspector Gadget 1x35",
          "El Inspector Gadget 1x36",
          "El Inspector Gadget 1x37",
          "El Inspector Gadget 1x38",
          "El Inspector Gadget 1x39",
          "El Inspector Gadget 1x40",
          "El Inspector Gadget 1x41",
          "El Inspector Gadget 1x42",
          "El Inspector Gadget 1x43",
          "El Inspector Gadget 1x44",
          "El Inspector Gadget 1x45",
          "El Inspector Gadget 1x46",
          "El Inspector Gadget 1x47",
          "El Inspector Gadget 1x48",
          "El Inspector Gadget 1x49",
          "El Inspector Gadget  1x50",
          "El Inspector Gadget 1x51",
          "El Inspector Gadget 1x52",
          "El Inspector Gadget 1x53",
          "El Inspector Gadget 1x54",
          "El Inspector Gadget 1x55",
          "El Inspector Gadget 1x56",
          "El Inspector Gadget 1x57",
          "El Inspector Gadget 1x58",
          "El Inspector Gadget 1x59",
          "El Inspector Gadget 1x60",
          "El Inspector Gadget 1x61",
          "El Inspector Gadget 1x62",
          "El Inspector Gadget 1x63",
          "El Inspector Gadget 1x64",
          "El Inspector Gadget 1x66",
          "El Inspector Gadget 1x67",
          "El Inspector Gadget 1x68",
          "El Inspector Gadget 1x70",
          "El Inspector Gadget 1x71",
          "El Inspector Gadget 1x72",
          "El Inspector Gadget 1x73",
          "El Inspector Gadget 1x74",
          "El Inspector Gadget 1x75",
          "El Inspector Gadget 1x76",
          "El Inspector Gadget 1x77",
          "El Inspector Gadget 1x78",
          "El Inspector Gadget 1x79",
          "El Inspector Gadget 1x80",
          "El Inspector Gadget 1x81",
          "El Inspector Gadget 1x82",
          "El Inspector Gadget 1x84",
          "El Inspector Gadget 1x85"
        ]
      }
    ]
  },
  {
    "id": "kidd-video",
    "emision": 1988,
    "portada": "https://i.ytimg.com/vi/PFq_9AFzuEM/hqdefault.jpg",
    "titulo": "Kidd Video",
    "original": "Kidd Video",
    "anyo": 1984,
    "pais": "Estados Unidos · França",
    "estudio": "DIC / Saban",
    "sinopsis": "Un grup de rock xaval atrapat en un món de dibuixos animats, perseguit pel Mestre del Sò.",
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ_ma8ogFnBNugDvhxR4RNWU"
      }
    ]
  },
  {
    "id": "kiu",
    "emision": 1985,
    "titulo": "Kiu i els seus amics",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Kiu i els seus amics català capítol"
      }
    ]
  },
  {
    "id": "osset-faluc",
    "portada": "https://i.ytimg.com/vi/DLksm5Qj-gE/hqdefault.jpg",
    "emision": 1985,
    "titulo": "L'osset Faluc",
    "original": "Miś Uszatek",
    "anyo": 1975,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "L'osset Faluc català capítol"
      }
    ]
  },
  {
    "id": "abeja-maya",
    "portada": "https://i.ytimg.com/vi/Zaku2z-zmUc/hqdefault.jpg",
    "emision": 1978,
    "titulo": "La abeja Maya",
    "original": "Mitsubachi Māya no Bōken",
    "anyo": 1975,
    "fuentes": [
      {
        "nombre": "Capítulo 1 (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "tipo": "youtube-videos",
        "ids": [
          "lG7PKDsmWPQ"
        ],
        "titulos": [
          "Episodio 1: Gustavo y Emma"
        ]
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "La abeja Maya capítulo completo castellano"
      }
    ]
  },
  {
    "id": "aldea-del-arce",
    "emision": 1987,
    "titulo": "La aldea del arce",
    "original": "Maple Town Monogatari",
    "anyo": 1986,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "sinopsis": "Patty, una conejita, y su familia se mudan a la Aldea del Arce, un pueblo de animalitos donde siempre hay algún lío que arreglar con Bobby y sus amigos.",
    "fuentes": [
      {
        "nombre": "Castellano (España)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVDRip (51 de 52 capítulos; falta el 50)",
        "tipo": "archive",
        "ids": [
          "la-aldea-del-arce"
        ]
      }
    ]
  },
  {
    "id": "bola-de-cristal",
    "emision": 1984,
    "portada": "https://i.ytimg.com/vi/ljuk2pL6I-s/hqdefault.jpg",
    "titulo": "La Bola de Cristal",
    "anyo": 1984,
    "pais": "España",
    "estudio": "TVE",
    "sinopsis": "El programa de los sábados por la mañana de TVE con Alaska, los Electroduendes, la Bruja Avería y los dibujos de la época.",
    "fuentes": [
      {
        "nombre": "Programas completos",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "62 programas",
        "tipo": "youtube-lista",
        "id": "PLaCQxemyt61GJYcuGx89MavkcY9JSWFkL"
      }
    ]
  },
  {
    "id": "familia-robinson",
    "portada": "https://i.ytimg.com/vi/EmCBrpwgAiA/hqdefault.jpg",
    "emision": 1983,
    "titulo": "La familia Robinson",
    "original": "Kazoku Robinson Hyōryūki: Fushigi na Shima no Furōne",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "La familia Robinson capítulo completo castellano"
      }
    ]
  },
  {
    "id": "llamada-de-los-gnomos",
    "portada": "https://i.ytimg.com/vi/Pout87J3J_c/hqdefault.jpg",
    "emision": 1987,
    "titulo": "La llamada de los gnomos",
    "anyo": 1987,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "La llamada de los gnomos capítulo completo castellano"
      }
    ]
  },
  {
    "id": "pantera-rosa",
    "caratula": "https://iiif.archive.org/image/iiif/3/coleccion-de-caratula-de-vhs-beta%2FLA_PANTERA_ROSA_VHS.JPG/full/420,/0/default.jpg",
    "emision": 1985,
    "titulo": "La pantera rosa",
    "original": "The Pink Panther",
    "anyo": 1969,
    "fuentes": [
      {
        "nombre": "Cortos clásicos (canal oficial, casi sin diálogos)",
        "idioma": [
          "en"
        ],
        "soporte": "Web",
        "calidad": "130 cortos",
        "tipo": "youtube-lista",
        "id": "PLtS1NoNTpe8Do7Ug93s_YAH92VXXsX5iU"
      },
      {
        "nombre": "The Pink Panther Show (canal oficial)",
        "idioma": [
          "en"
        ],
        "soporte": "Web",
        "calidad": "59 vídeos",
        "tipo": "youtube-lista",
        "id": "PLtS1NoNTpe8Cm_dgGZMe5hAUpPCemj1Uz"
      },
      {
        "nombre": "Castellano",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "archive",
        "ids": [
          "la-pantera-rosa-2"
        ]
      },
      {
        "nombre": "La Pantera Rosa - Capítulos Completos ✅ (YouTube · Libre Streaming)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLnRWgs8VJa1WM5rS8Sl1iNJaXFAPiHOON"
      }
    ]
  },
  {
    "id": "memole",
    "portada": "https://i.ytimg.com/vi/JTxf3N4_FTo/hqdefault.jpg",
    "emision": 1987,
    "titulo": "La petita Memole",
    "original": "Tongari Bōshi no Memoru",
    "anyo": 1984,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "La petita Memole català capítol"
      }
    ]
  },
  {
    "id": "polon",
    "portada": "https://i.ytimg.com/vi/eVGpjo4Zgx8/hqdefault.jpg",
    "emision": 1986,
    "titulo": "La petita Polon",
    "original": "Ochamegami Monogatari: Korokoro Poron",
    "anyo": 1974,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "La petita Polon català capítol"
      }
    ]
  },
  {
    "id": "la-sirenita-serie",
    "emision": 1993,
    "portada": "https://archive.org/services/img/1697AS",
    "titulo": "La Sirenita (la serie)",
    "original": "Disney's The Little Mermaid",
    "anyo": 1992,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Television Animation",
    "sinopsis": "Las aventuras de Ariel bajo el mar antes de la película, con Sebastián y Flounder.",
    "fuentes": [
      {
        "nombre": "LaserDisc americano",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "1 disco",
        "nota": "Edición americana en LaserDisc (inglés). Cada archivo es un disco entero, con 2 o 3 capítulos seguidos.",
        "tipo": "archive",
        "ids": [
          "1697AS"
        ]
      }
    ]
  },
  {
    "id": "cobi-troupe",
    "emision": 1992,
    "titulo": "La Troupe d'en Cobi",
    "original": "The Cobi Troupe",
    "anyo": 1992,
    "pais": "España",
    "estudio": "BRB Internacional / TVE",
    "sinopsis": "Cobi, la mascota de Barcelona 92, y su pandilla, en la serie que acompañó a los Juegos Olímpicos.",
    "fuentes": [
      {
        "nombre": "Doblatge català",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "the-cobi-troupe-01-catalan-dub"
        ]
      }
    ]
  },
  {
    "id": "willy-fog",
    "portada": "https://i.ytimg.com/vi/GJUnJcKjeyA/hqdefault.jpg",
    "emision": 1984,
    "titulo": "La vuelta al mundo de Willy Fog",
    "original": "La volta al món de Willy Fog",
    "anyo": 1983,
    "pais": "España · Japón",
    "estudio": "BRB Internacional / Nippon Animation",
    "episodios": 26,
    "sinopsis": "Phileas Fog, convertido en león, apuesta que dará la vuelta al mundo en ochenta días, con Rigodón, Tico y Romy, y con Transfer siempre detrás.",
    "fuentes": [
      {
        "nombre": "Castellano (serie completa)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "26 capítulos",
        "tipo": "youtube-lista",
        "id": "PL82F9AECFA0523F53"
      },
      {
        "nombre": "Doblatge català (Circuit Català de TVE-2, 1988)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "la-vuelta-al-mundo-de-willy-fog-la-volta-al-mon-de-willy-fog-catala"
        ]
      }
    ]
  },
  {
    "id": "lamu",
    "emision": 1991,
    "titulo": "Lamu",
    "original": "Urusei Yatsura",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "sèrie, pel·lícules i OVAs",
        "tipo": "archive",
        "ids": [
          "urusei-yatsura-lamu"
        ]
      }
    ]
  },
  {
    "id": "tom-sawyer",
    "portada": "https://i.ytimg.com/vi/W2jTEQHMigw/hqdefault.jpg",
    "emision": 1983,
    "titulo": "Las aventuras de Tom Sawyer",
    "original": "Tom Sawyer no Bōken",
    "anyo": 1980,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Las aventuras de Tom Sawyer capítulo completo castellano"
      }
    ]
  },
  {
    "id": "winnie-pooh-88",
    "emision": 1990,
    "portada": "https://archive.org/services/img/617AS",
    "titulo": "Las nuevas aventuras de Winnie the Pooh",
    "original": "The New Adventures of Winnie the Pooh",
    "anyo": 1988,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Television Animation",
    "sinopsis": "Pooh, Tigger, Piglet, Ígor y Christopher Robin en el Bosque de los Cien Acres.",
    "fuentes": [
      {
        "nombre": "LaserDisc americano",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "2 discos",
        "nota": "Edición americana en LaserDisc (inglés). Cada archivo es un disco entero, con 2 o 3 capítulos seguidos.",
        "tipo": "archive",
        "ids": [
          "617AS",
          "1341AS"
        ]
      }
    ]
  },
  {
    "id": "supernenas",
    "emision": 1999,
    "titulo": "Las Supernenas",
    "original": "The Powerpuff Girls",
    "anyo": 1998,
    "fuentes": [
      {
        "nombre": "Las Supernenas Capitulos Completos Castellano (YouTube · Rauf Khan info)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLqjfJ2LcU1kC3llab7-jDudzSQfrrg9wG"
      }
    ]
  },
  {
    "id": "tortugas-ninja",
    "emision": 1990,
    "titulo": "Las tortugas Ninja",
    "original": "Teenage Mutant Ninja Turtles",
    "anyo": 1987,
    "fuentes": [
      {
        "nombre": "Castellano",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "archive",
        "ids": [
          "las-tortugas-ninjalos-ninja-tortugas-adolescentes-mutantes-decima-temporada"
        ]
      },
      {
        "nombre": "Català (TV3)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "8 capítols solts",
        "tipo": "youtube-lista",
        "id": "PLAYAdoys5WBqIcs2Xvnp2XLxuuDfB9nlQ"
      },
      {
        "nombre": "Primera temporada (Nickelodeon en Español)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "5 capítulos en un vídeo",
        "nota": "Canal oficial de Nickelodeon en Español. Probablemente doblaje latino; puede no verse en todos los países.",
        "tipo": "youtube-videos",
        "ids": [
          "g2vG-TGXlY8"
        ],
        "titulos": [
          "Temporada 1 completa (5 capítulos)"
        ]
      }
    ]
  },
  {
    "id": "tintin",
    "emision": 1992,
    "titulo": "Les aventures de Tintín",
    "original": "Les Aventures de Tintin",
    "anyo": 1991,
    "pais": "Francia · Canadá",
    "estudio": "Ellipse / Nelvana",
    "sinopsis": "La adaptación animada de los álbumes de Hergé, con el doblaje catalán que emitió TV3 en los noventa.",
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (recuperat per una biblioteca municipal)",
        "idioma": [
          "ca"
        ],
        "soporte": "DVD",
        "tipo": "archive",
        "ids": [
          "tintin_catala"
        ]
      },
      {
        "nombre": "Castellano (Zona Retro)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "13 capítulos",
        "tipo": "archive",
        "ids": [
          "Retrocanal"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "massagran",
    "portada": "https://i.ytimg.com/vi/Rrvpm8Dc_cI/hqdefault.jpg",
    "emision": 1994,
    "titulo": "Les aventures extraordinàries d'en Massagran",
    "anyo": 1994,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Les aventures extraordinàries d'en Massagran català capítol"
      }
    ]
  },
  {
    "id": "tres-bessones",
    "portada": "https://i.ytimg.com/vi/E5c--pEcGEU/hqdefault.jpg",
    "emision": 1997,
    "titulo": "Les tres bessones",
    "anyo": 1995,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Les tres bessones català capítol"
      }
    ]
  },
  {
    "id": "aurones",
    "emision": 1987,
    "titulo": "Los Aurones",
    "anyo": 1987,
    "fuentes": [
      {
        "nombre": "Serie completa",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "25 capítulos",
        "tipo": "archive",
        "ids": [
          "los-aurones"
        ]
      }
    ]
  },
  {
    "id": "caballeros-del-zodiaco",
    "emision": 1990,
    "titulo": "Los Caballeros del Zodiaco",
    "original": "Saint Seiya",
    "anyo": 1986,
    "fuentes": [
      {
        "nombre": "Memorial box",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "cdz-memorialbox"
        ]
      },
      {
        "nombre": "Las 12 casas (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "saga del Santuario en un vídeo",
        "tipo": "youtube-videos",
        "ids": [
          "ie4F9ARN6xU"
        ],
        "titulos": [
          "Las 12 casas"
        ]
      },
      {
        "nombre": "DVD: películas y saga de Hades",
        "idioma": [
          "es",
          "it"
        ],
        "soporte": "DVD",
        "tipo": "archive",
        "ids": [
          "zodiaco-isos"
        ],
        "minMB": 100,
        "nota": "Copias de DVD; algunas partes pueden faltar."
      }
    ]
  },
  {
    "id": "saint-seiya-omega",
    "emision": 2013,
    "portada": "https://i.ytimg.com/vi/lg-CeEvaO0E/hqdefault.jpg",
    "titulo": "Los Caballeros del Zodiaco Omega",
    "original": "Saint Seiya Omega",
    "anyo": 2012,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "sinopsis": "Una nueva generación de caballeros, con Kōga como Pegaso, defiende a Atenea veinticinco años después de la serie clásica.",
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Saint Seiya Omega capítulo completo castellano"
      }
    ]
  },
  {
    "id": "cachorros-libro-selva",
    "emision": 1996,
    "portada": "https://archive.org/services/img/mexican-latin-american-jungle-cubs-volume-1",
    "titulo": "Los cachorros del Libro de la Selva",
    "original": "Jungle Cubs",
    "anyo": 1996,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Television Animation",
    "fuentes": [
      {
        "nombre": "VHS volumen 1 (doblaje mexicano)",
        "idioma": [
          "es-419"
        ],
        "soporte": "VHS",
        "tipo": "archive",
        "ids": [
          "mexican-latin-american-jungle-cubs-volume-1"
        ]
      }
    ]
  },
  {
    "id": "centuriones",
    "emision": 1987,
    "titulo": "Los Centuriones",
    "original": "The Centurions",
    "anyo": 1986,
    "pais": "Estados Unidos",
    "estudio": "Ruby-Spears",
    "sinopsis": "Tres héroes que se acoplan armaduras y armas desde una estación orbital para frenar al doctor Terror.",
    "fuentes": [
      {
        "nombre": "Zona Retro (archive.org)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "50 capítulos",
        "tipo": "archive",
        "ids": [
          "los-centuriones_202305"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "diminutos",
    "portada": "https://i.ytimg.com/vi/lPHVQGZX54w/hqdefault.jpg",
    "emision": 1985,
    "titulo": "Los diminutos",
    "original": "Les Minipouss",
    "anyo": 1983,
    "fuentes": [
      {
        "nombre": "Serie completa",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "29 capítulos",
        "tipo": "youtube-lista",
        "id": "PLx5yOvA8qMRWVlvCjkWrJkAuzb9J-OVts"
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Los diminutos capítulo completo castellano"
      }
    ]
  },
  {
    "id": "ewoks",
    "portada": "https://i.ytimg.com/vi/ebEcAHGkzlI/hqdefault.jpg",
    "emision": 1987,
    "titulo": "Los Ewoks",
    "original": "Ewoks",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Los Ewoks capítulo completo castellano"
      }
    ]
  },
  {
    "id": "fruittis",
    "portada": "https://i.ytimg.com/vi/pXz8ne_VArs/hqdefault.jpg",
    "emision": 1990,
    "titulo": "Los Fruittis",
    "anyo": 1990,
    "fuentes": [
      {
        "nombre": "Serie completa en castellano",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "35 capítulos · 1080p",
        "tipo": "youtube-lista",
        "id": "PLcjMtcQ_1BGUoHUAnGGezIBNTF9kko8e1"
      }
    ]
  },
  {
    "id": "gatos-samurai",
    "emision": 1993,
    "titulo": "Los gatos samurái",
    "original": "Kyatto Ninden Teyandee",
    "anyo": 1990,
    "fuentes": [
      {
        "nombre": "Serie (1990)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "55 capítulos",
        "tipo": "archive",
        "ids": [
          "GatosSamurai90"
        ]
      },
      {
        "nombre": "🎬 SERIE COMPLETA │ Los Gatos Samurai (castellano) (YouTube · EL RINCÓN DE LAS CURIOSIDADES)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-videos",
        "ids": [
          "33p0vCoicuw",
          "ZTbi5MPyeGk",
          "gq3voMztOEc",
          "VYeqgEAFqvY",
          "qTID4MzoS7I",
          "pHgfhW7wNoE",
          "Ojm8yg8-2Ao",
          "XO4xbQFfRBw",
          "d6JGhFVSOSk",
          "82LZwtL5LjA",
          "9dJPdqG7MDs",
          "4t35JAq43EE",
          "Q2sPCqzNGcg",
          "qGj84iM8x8w",
          "hbaDbDBLDm8",
          "REdZEbvwUrc",
          "PiG_sWFWZ74",
          "5qcmrF_dVfw",
          "7pd3INP1BpM",
          "3eRXxQfeLqc",
          "tCJ1w_kbnoE",
          "etkWiKSegH0",
          "LIeUIFIEkF8",
          "my1Xzr0MK3c",
          "JVHEN_3rSBk",
          "_S-RGcSHaaM",
          "pBW5FKMTOIs",
          "5Qew-ZKdFGo",
          "5IUbikIsYyU",
          "gxR8RDwMAZw",
          "2KpvyOdvOhY",
          "L_sfjipGAqg",
          "6kjtVwSOe4A",
          "oJdebAftinI",
          "fEwWqGE6KFk",
          "s-pERt1qwVA",
          "TNh1quk0EhY",
          "KH2pFBQoozE",
          "UKbCTMwVbL8",
          "zq9jzdbhilg",
          "wd7IHUB8Rbs",
          "MUzUAt4Xge0",
          "dzSHYmKBIBA",
          "AurmN0QpDXo",
          "lWDpdbGXRY0",
          "MLxpBdzW3Ck"
        ],
        "titulos": [
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 01 - El Dragón Destructor",
          "⭐️ Everything you'll find in THE CURIOSITY CORNER │ With 𝓐 ٭𝓜 ٭⭐ a.m. officialaccount",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 02 - Juanito, El Monstruo Sushi",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 03 - El Gran Problema Subterráneo",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 04 - El Gran Pollo Dorado",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 05 - El Sótano Descompuesto",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 06 - El Gran Cantante",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 07. La Patata Nuclear",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 08 - El Traje Extraño",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 09 - Muchos Problemas Para La Princesa",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 10 - Los Gatos Aclimatados",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 11 - Cámara Gatuna Escondida",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 12 - Los Gatos Samurái Son Sólo Humanos Parte 1",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 13 - Los Gatos Samurái Son Sólo Humanos Parte 2",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 14 - Los Felinos Transformados",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 15 - El Caso Del Billonario Fraudulento",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 16 - La Sed De Conocimieto De Gran Quesote",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 17 - Campo De Tirabuzones",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 18 - El Truco Del Doble Speedy",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 19 - Escuela de modelaje samurai",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 20 - Problemas Desentonados",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 21 - Pájaros Entregapizzas",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 22 - El Gran Quesote Actor",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 23 - El Hijo Del Gran Quesote",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 24 - Las Mariposas Cambiantes",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 25 - El Castigo De Los Gatos Samurai",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 26 - Epidemia De Locura En Pequeño Tokyo",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 27 - El Terror De La Isla De Los Prisioneros",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 28 - Destructo Robots At Popular Prices",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 29 - Todos Se Olvidan De Guido",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 30 - Sólo Necesitas Amor",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 31 - La Flauta Mágica De Polly",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 32 - Encuentros Porcinos Del Tercer Tipo",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 33 - El TV De Alta Definición Del Gran Quesote",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 34 - El Reparto Funesto",
          "Samurai Pizza Cats / Los Gatos Samurái. Episodio 35 - La Explotación De La Juventud",
          "🎮 TODOS los personajes de la saga STREET FIGHTER",
          "🎮 ALL the characters from the MORTAL KOMBAT saga",
          "🎮 ALL characters in the TEKKEN saga",
          "🎮 COMPLETE METAL GEAR HISTORY │ Chronology │ Hideo Kojima",
          "📖 La divina comedia de Dante Alighieri │ COMPLETA",
          "🌏 Mark Antony and Cleopatra",
          "🌏 Leonardo Torres Quevedo │ Inventor │ Mathematician │ Engineer",
          "🎥 ALL DC movies and series that exist │ GUIDE",
          "🎥 TODAS las películas y series MARVEL que existen │ GUÍA",
          "🎥 5 Películas románticas ❤️ para ver en pareja │ parte 2"
        ],
        "lista": "PLyq8RHRc3jNgQPK70eSzWet0X1ImrvxXF"
      }
    ]
  },
  {
    "id": "motorratones",
    "portada": "https://i.ytimg.com/vi/lFoAAStgMXo/hqdefault.jpg",
    "emision": 1994,
    "titulo": "Los motorratones de Marte",
    "original": "Biker Mice from Mars",
    "anyo": 1993,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Los motorratones de Marte capítulo completo castellano"
      }
    ]
  },
  {
    "id": "osos-amorosos",
    "portada": "https://i.ytimg.com/vi/7O67y8LetCQ/hqdefault.jpg",
    "emision": 1987,
    "titulo": "Los osos amorosos",
    "original": "The Care Bears",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Los osos amorosos capítulo completo castellano"
      }
    ]
  },
  {
    "id": "muppet-babies",
    "emision": 1987,
    "portada": "https://i.ytimg.com/vi/A-ebuKINMPE/hqdefault.jpg",
    "titulo": "Los Pequeños Muppets",
    "original": "Jim Henson's Muppet Babies",
    "anyo": 1984,
    "pais": "Estados Unidos",
    "estudio": "Marvel Productions / Jim Henson Productions",
    "sinopsis": "Kermit, Piggy, Fozzie, Gonzo y compañía de bebés, en la habitación de juegos de la Niñera, donde cualquier cosa se convierte en aventura gracias a la imaginación.",
    "fuentes": [
      {
        "nombre": "Temporadas 1–8",
        "idioma": [
          "es",
          "en"
        ],
        "soporte": "TV",
        "calidad": "106 vídeos",
        "nota": "La lista mezcla capítulos en español y en inglés.",
        "tipo": "youtube-lista",
        "id": "PL66uFhLFcmNLHZ7vkU1boFnMUi-QuB4ju"
      }
    ]
  },
  {
    "id": "pitufos",
    "portada": "https://i.ytimg.com/vi/ygjV8w-v3nM/hqdefault.jpg",
    "emision": 1983,
    "titulo": "Los Pitufos",
    "original": "The Smurfs",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Los Pitufos capítulo completo castellano"
      }
    ]
  },
  {
    "id": "snorkels",
    "portada": "https://i.ytimg.com/vi/nrFtfJF5fnU/hqdefault.jpg",
    "emision": 1986,
    "titulo": "Los Snorkels",
    "original": "Snorks",
    "anyo": 1984,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Los Snorkels capítulo completo castellano"
      }
    ]
  },
  {
    "id": "trotamusicos",
    "emision": 1989,
    "titulo": "Los Trotamúsicos",
    "anyo": 1989,
    "fuentes": [
      {
        "nombre": "Serie completa (DVD)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVDRemux",
        "tipo": "archive",
        "ids": [
          "los-trotamusicos-DVDremux"
        ]
      },
      {
        "nombre": "Grabaciones de TV",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "los.-trotamusicos"
        ]
      }
    ]
  },
  {
    "id": "cazafantasmas",
    "emision": 1990,
    "titulo": "Los verdaderos Cazafantasmas",
    "original": "The Real Ghostbusters",
    "anyo": 1986,
    "fuentes": [
      {
        "nombre": "Castellano (serie completa)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "146 capítulos",
        "tipo": "archive",
        "ids": [
          "Cazafantasmas86"
        ]
      },
      {
        "nombre": "Els Caçafantasmes (Anime en Valencià)",
        "idioma": [
          "va"
        ],
        "soporte": "TV",
        "calidad": "98 capítols",
        "tipo": "archive",
        "ids": [
          "anime-en-valencia.-els.-cacafantasmes.-2x-50.-un.-fantasma.-creix.-a.-brooklyn.-"
        ]
      }
    ]
  },
  {
    "id": "lucky-luke",
    "portada": "https://i.ytimg.com/vi/oJk3rxJ3l10/hqdefault.jpg",
    "emision": 1991,
    "titulo": "Lucky Luke",
    "anyo": 1983,
    "fuentes": [
      {
        "nombre": "Lucky Luke Castellano Con 52 Capítulos Completos En Español España. (YouTube · ANDREAS EL VIAJERO. )",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLmdLOXt-r6Y94QmmyoJ-cm3dhFdGsgOKg"
      },
      {
        "nombre": "Lucky Luke en catalán completa (YouTube · Ortega xlr8)",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLLDUNilPjc5y4R3fV5gpdMXaSEpfkCIAs"
      }
    ]
  },
  {
    "id": "lupin-iii",
    "emision": 1990,
    "titulo": "Lupin III",
    "anyo": 1977,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Lupin III capítulo completo castellano"
      }
    ]
  },
  {
    "id": "marco",
    "portada": "https://i.ytimg.com/vi/PJW0R5Boo1E/hqdefault.jpg",
    "emision": 1977,
    "titulo": "Marco",
    "original": "Haha wo Tazunete Sanzenri",
    "anyo": 1976,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Marco capítulo completo castellano"
      }
    ]
  },
  {
    "id": "mas-alla-del-jardin",
    "emision": 2014,
    "portada": "https://archive.org/services/img/over.the.-garden.-wall.-2014.-s-01-e-10.-the.-unknown",
    "titulo": "Más allá del jardín",
    "original": "Over the Garden Wall",
    "anyo": 2014,
    "pais": "Estados Unidos",
    "estudio": "Cartoon Network",
    "fuentes": [
      {
        "nombre": "Miniserie completa (castellano)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "10 capítulos",
        "tipo": "archive",
        "ids": [
          "over.the.-garden.-wall.-2014.-s-01-e-10.-the.-unknown"
        ]
      }
    ]
  },
  {
    "id": "mazinger-z",
    "emision": 1978,
    "titulo": "Mazinger Z",
    "anyo": 1972,
    "fuentes": [
      {
        "nombre": "Castellano",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "92 capítulos",
        "tipo": "archive",
        "ids": [
          "mazinger-z_202304"
        ]
      },
      {
        "nombre": "Doblatge català (Canal 33)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "nota": "Copia encontrada automáticamente en archive.org: comprueba que sea el doblaje que recuerdas.",
        "tipo": "archive",
        "ids": [
          "mazinger-z-33-love-stoorey-210.net-lovestoorey-210.blogspot.com-stoorey-210-dram"
        ]
      },
      {
        "nombre": "Archive.org (Zona Retro)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "20 capítulos",
        "tipo": "archive",
        "ids": [
          "mazingerz_202307"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "misha-ossa",
    "emision": 1991,
    "titulo": "Misha, el petit ós",
    "original": "Koguma no Misha",
    "anyo": 1979,
    "fuentes": [
      {
        "nombre": "El osito Misha (DVD)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "26 capítulos",
        "tipo": "archive",
        "ids": [
          "misha-the-bearcub-dvd"
        ]
      }
    ]
  },
  {
    "id": "misha-gata",
    "portada": "https://i.ytimg.com/vi/VH3U7a45mnI/hqdefault.jpg",
    "emision": 1990,
    "titulo": "Misha, la gata violeta",
    "anyo": 1990,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Misha, la gata violeta català capítol"
      }
    ]
  },
  {
    "id": "mofli",
    "portada": "https://i.ytimg.com/vi/OudbZHQgL04/hqdefault.jpg",
    "emision": 1987,
    "titulo": "Mofli, el último koala",
    "anyo": 1987,
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ-5YMxolenQVPBqEiWpBubJ"
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Mofli, el último koala capítulo completo castellano"
      },
      {
        "nombre": "Castellano (Zona Retro)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "12 capítulos",
        "tipo": "archive",
        "ids": [
          "1_20230515_20230515_2019"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "monster",
    "emision": 2009,
    "portada": "https://archive.org/services/img/monster-by-naoki-urasawa",
    "titulo": "Monster",
    "original": "Monster",
    "anyo": 2004,
    "pais": "Japón",
    "estudio": "Madhouse",
    "episodios": 74,
    "sinopsis": "El doctor Tenma salva la vida a un niño, Johan, y años después descubre que ha devuelto al mundo a un asesino. Thriller de Naoki Urasawa por la Alemania de después del Muro. No es para niños.",
    "fuentes": [
      {
        "nombre": "Castellano (720p, MKV)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "49 de 74 capítulos",
        "nota": "Archivos MKV con audio en castellano, inglés y japonés. En el navegador suena la primera pista, que debería ser la castellana. Si algún capítulo no arranca, usa la versión en japonés.",
        "tipo": "archive",
        "ids": [
          "monster-01-720p-cast-eng-jap-subs"
        ]
      },
      {
        "nombre": "Versión original japonesa (74 capítulos)",
        "idioma": [
          "ja"
        ],
        "soporte": "Web",
        "calidad": "serie completa",
        "tipo": "archive",
        "ids": [
          "monster-by-naoki-urasawa"
        ]
      }
    ]
  },
  {
    "id": "musculman",
    "portada": "https://i.ytimg.com/vi/G4tyZLo06Zw/hqdefault.jpg",
    "emision": 1991,
    "titulo": "Musculman",
    "original": "Kinnikuman",
    "anyo": 1983,
    "pais": "Japón",
    "estudio": "Toei Animation",
    "sinopsis": "Un superhéroe torpe y comilón, príncipe de un planeta lejano, que lucha en combates de lucha libre contra superhombres de todo el mundo. En TV3, con doblaje catalán.",
    "fuentes": [
      {
        "nombre": "Doblatge TV3",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "youtube-lista",
        "id": "PL_SMSR5nBSe-wnrpJOnqyLXQWx5qLMKTB"
      }
    ]
  },
  {
    "id": "naruto",
    "emision": 2002,
    "portada": "https://i.ytimg.com/vi/sioePE_9vZo/hqdefault.jpg",
    "titulo": "Naruto",
    "original": "Naruto",
    "anyo": 2002,
    "pais": "Japón",
    "estudio": "Studio Pierrot",
    "fuentes": [
      {
        "nombre": "Capítulos (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "13 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLGpxnliw4Vny5ag5C_qIihx-Mg-8EipLM",
        "ids": [
          "sioePE_9vZo",
          "cxhEgYnRenk",
          "hSgERmVk304",
          "TvfsYpQuRcI",
          "qceSQr17r4w",
          "eYu4n-0xKqw",
          "teR0rstF3s0",
          "vJNLf8rbxoc",
          "aj8hgtEbO_Q",
          "7L05jub9zk4",
          "MZlflyFOD88",
          "rLkXFB61Z3A",
          "cNQHB5_voTQ"
        ],
        "titulos": [
          "NARUTO CAPITULO 1 EN ESPAÑOL 💥",
          "Naruto thought he could surprise Kakashi… until this happened",
          "Naruto and Team 7 face their first real threat",
          "Kakashi Taught Them a Lesson Naruto and Sasuke Would Never Forget | Naruto Classic",
          "Naruto capitulo 3",
          "naruto capitulo 3 SD",
          "Naruto capitulo 4",
          "Naruto capitulo 18",
          "peliculas de( Naruto capitulo) 21 - peliculas en Espanol HD",
          "Los exámenes Chunin Naruto 🍜",
          "Kabuto Pushed Kakashi to the Brink: The Most Dangerous Battle | Naruto",
          "Naruto in Latin American Spanish",
          "Naruto vs Sasuke: Uno queria salvar a un Amigo y el otro intentaba no matarlo..."
        ]
      }
    ]
  },
  {
    "id": "ninja-hattori",
    "portada": "https://i.ytimg.com/vi/4Jx3boG_gKQ/hqdefault.jpg",
    "emision": 1992,
    "titulo": "Ninja Hattori",
    "original": "Ninja Hattori-kun",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "Ninja Hattori en Español (YouTube, canal oficial)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-lista",
        "id": "PLs14L_mtbw0dtbYFEK1pNLN3GcpamOMao"
      }
    ]
  },
  {
    "id": "pac-man",
    "portada": "https://i.ytimg.com/vi/2ghNtV6JOyw/hqdefault.jpg",
    "emision": 1985,
    "titulo": "Pac-Man",
    "anyo": 1982,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Pac-Man català capítol"
      }
    ]
  },
  {
    "id": "darkwing-duck",
    "emision": 1992,
    "portada": "https://archive.org/services/img/1633AS",
    "titulo": "Pato Darkwing",
    "original": "Darkwing Duck",
    "anyo": 1991,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Television Animation",
    "sinopsis": "El superhéroe más presumido de San Canario, con su ayudante Zumbakuak y su hija Gosalyn.",
    "fuentes": [
      {
        "nombre": "LaserDisc americano",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "2 discos",
        "nota": "Edición americana en LaserDisc (inglés). Cada archivo es un disco entero, con 2 o 3 capítulos seguidos.",
        "tipo": "archive",
        "ids": [
          "1633AS",
          "1634AS"
        ]
      }
    ]
  },
  {
    "id": "planeta-imaginario",
    "emision": 1983,
    "portada": "https://i.ytimg.com/vi/jimm-MiIDVQ/hqdefault.jpg",
    "titulo": "Planeta Imaginario",
    "anyo": 1983,
    "pais": "España",
    "estudio": "TVE",
    "sinopsis": "Programa infantil de TVE: marionetas, cuentos y dibujos animados, todo en un planeta de fantasía.",
    "fuentes": [
      {
        "nombre": "Programas completos",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "79 programas",
        "tipo": "youtube-lista",
        "id": "PLaCQxemyt61FTlznc2LDf8cGwFbIP-w1z"
      }
    ]
  },
  {
    "id": "pokemon",
    "emision": 1999,
    "titulo": "Pokémon",
    "original": "Pocket Monsters",
    "anyo": 1997,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Pokémon capítulo completo castellano"
      }
    ]
  },
  {
    "id": "popeye",
    "emision": 1985,
    "portada": "https://i.ytimg.com/vi/nJGkP0IR21U/hqdefault.jpg",
    "titulo": "Popeye, el mariner",
    "original": "Popeye the Sailor / The All New Popeye Hour",
    "anyo": 1978,
    "pais": "Estados Unidos",
    "estudio": "Hanna-Barbera / King Features",
    "sinopsis": "El mariner dels espinacs contra en Brutus, amb l'Olivia sempre al mig. Inclou també El nou show de Popeye.",
    "fuentes": [
      {
        "nombre": "Doblatge TV3 (YouTube · Dibuixos animats en català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "calidad": "27 capítols",
        "tipo": "youtube-lista",
        "id": "PLXWihA2RDyZ9JUE6vBxTp1qRNJocsjbxq"
      }
    ]
  },
  {
    "id": "power-rangers",
    "emision": 1994,
    "portada": "https://i.ytimg.com/vi/3H0j4RdrubE/hqdefault.jpg",
    "titulo": "Power Rangers",
    "original": "Mighty Morphin Power Rangers",
    "anyo": 1993,
    "pais": "Estados Unidos",
    "estudio": "Saban",
    "fuentes": [
      {
        "nombre": "Mighty Morphin (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "101 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLr_UAhQSlwSU6bk5xe0qS6dWnA5UO9ElO",
        "ids": [
          "3H0j4RdrubE",
          "dIyzUuRHsWY",
          "nfhq_F7lunE",
          "dx5RH5Wf8Wo",
          "k0yFmp3RioE",
          "TVy0JehTUR4",
          "0qwXAsIKvjw",
          "otxepPY4SGM",
          "Ucx0Q27fBlI",
          "wTVq6CY3ULk",
          "er4HIeAE1oA",
          "40-QAZ1INTQ",
          "jzEDuNU5nbA",
          "rJDuIn3pX1g",
          "I2EVIVKErM0",
          "SJOQ8xNCnQ4",
          "SFA25sKJvqI",
          "V2Fp5UlCkHY",
          "6WC57cbHX0Q",
          "4DLDt528HjM",
          "TZTMB58xjy0",
          "q7Sg7E2-4nc",
          "nOu6pPp301I",
          "02-bO50HzNc",
          "H4yXM1sEmw8",
          "XZzBX1AS9EA",
          "7qo6WTjvE_M",
          "BTxv5MHPjPg",
          "HZa7N7f3bT0",
          "HUZyipbqkJE",
          "Z2dcNIfxeBo",
          "a9y2SgnCFFA",
          "Xl6NMSMMnA0",
          "Jghkk-XnJI8",
          "i5cfvVIk88Y",
          "VO6MYn4rvQg",
          "hyVgRHm5Ioc",
          "AswPUWkXvNc",
          "a5TAZeZ9RzA",
          "fGAF878DLN4",
          "eR2shX21tO0",
          "6eJreeMZEj0",
          "48T_Qqf7NAE",
          "788_8GIuus4",
          "ne7Dq6f2lVQ",
          "9ZrycXjPQKs",
          "mWZ836IaJaA",
          "Hexd4cJnv8E",
          "nBQ8NNfcUfg",
          "OFfGjuI6H5Q",
          "Or_b33wMljE",
          "2FNdZ39MePU",
          "dp2vEpvIwTw",
          "Ev_RTQYKYhI",
          "GffpAO27_Rw",
          "1zbvc22NuM8",
          "hmHpD8Sd0P8",
          "O4Nnb11fuxc",
          "4BNLqCLcJIU",
          "PuTg8asEkPo",
          "21t5lR92sV4",
          "FRyPA3M5Ah8",
          "MU0twqsyIUk",
          "3gOzDCDCUIY",
          "T-ATgF_ejhw",
          "ENqf_5VaBvw",
          "A8bESHs5b58",
          "1ZwvvuX9ejU",
          "lWAfUntZ_iQ",
          "-y1eLxQ-ixQ",
          "4FbFnBo4hmY",
          "alFwTECP_74",
          "2WFhAVNZCys",
          "kpcjQlxsEUc",
          "rIKMYyIuh4M",
          "QdTiclEv_2o",
          "pnZwPJ0e16E",
          "YxHELHIrEgQ",
          "u-MSUq_4TcM",
          "d4sXZnpb3R0",
          "ix9Sq8iEmPk",
          "V_e2elKFLqg",
          "9srDJ7Pal3k",
          "Mwk5u5sA0mA",
          "fgGE7Oeakqw",
          "_CbelmHr0pw",
          "hgTcDaY_AR4",
          "GPrE_Vz-E-4",
          "_Cm7BX5CZ9I",
          "yjZWFuRYI0I",
          "rKnMTT0EdPc",
          "DWw_pFMFZag",
          "MfJKgMEy5LQ",
          "c7e-K4_B4iU",
          "C4FeaE35FRs",
          "LCLdCh-IEzY",
          "9y8kAk2u6ng",
          "kcytOwOiss4",
          "faAE7yMfiEY",
          "8miBc9BDPBI",
          "-au72ahRuJk"
        ],
        "titulos": [
          "El inicio 🧙‍♀️ Mighty Morphin Power Rangers ⚡ Power Rangers para Niños",
          "Power Rangers Mighty Morphin: Dame Cinco ⚡ S01E02",
          "Rangers Unidos Contra el Mal ⚡ Mighty Morphin",
          "Un Duro Compromiso ⚡ | Mighty Morphin Power Rangers",
          "Power Rangers Mighty Morphin: Un Ritmo Diferente ⚡",
          "Guerra de Comida | Mighty Morphin | Episodio Completo 🍕",
          "El Ojo de Rita | Mighty Morphin | Episodio Completo 🔴⚡",
          "¡Cumpleaños de Zack! 🎂 Mighty Morphin Power Rangers ⚡",
          "Prohibido Payasear | Mighty Morphin | Ep 11 🎭",
          "Rangers Acusados de Malvados | Mighty Morphin Power Rangers ⚡",
          "Madame Woe | Mighty Morphin | Episodio 13 ⚡🎬",
          "Power Rangers: ¡Cambio De Mentalidad! 🔥 | Mighty Morphin S01 E16 | Power Rangers en Español",
          "Power Rangers Mighty Morphin: ¡Ranger Malvado! 🦹‍♂️⚡",
          "Tommy Ranger Oscuro Regresa ⚡ | Mighty Morphin Power Rangers",
          "Ranger Malvado Aparece 3 | Mighty Morphin Power Rangers 🔴⚡",
          "Power Rangers Mighty Morphin: ¡Ranger Malvado! ⚡🔥",
          "Power Rangers Mighty Morphin: ¡Ranger Malvado! 🦹⚡",
          "Power Rangers Mighty Morphin: ¡Monstruo Sin Sentido! ⚡🔥",
          "Power Rangers Mighty Morphin: ¡Araña Gigante! ⚡🕷️",
          "Power Rangers Mighty Morphin: ¡Flores Carnívoras! 🌺🔥",
          "Las Apariencias Engañan | Power Rangers Mighty Morphin ⚡",
          "La Isla De Las Ilusiones | Mighty Morphin | Episodio Completo 🎬",
          "Kimberly ¡Sin Miedo! | Mighty Morphin Power Rangers 🎬⚡",
          "Power Rangers: ¡Nace Una Estrella! ⭐ | Mighty Morphin S01 E32 | Power Rangers en Español",
          "Power Rangers Mighty Morphin: ¡Cirio Verde Ataca! ⚡",
          "El Cirio Verde Regresa | Power Rangers Mighty Morphin 💚⚡",
          "Power Rangers Confianza Total ⚡ Mighty Morphin Español",
          "Club Ambiente Limpio | Mighty Morphin | Ep 37 🦸",
          "Power Rangers Mighty Morphin: ¡Una Mala Comparación! 💥",
          "Power Rangers Mighty Morphin: ¡El Fin De Todo! 💥⚡",
          "Power Rangers Mighty Morphin: ¡El Fin De Todo! 💥⚡",
          "La Semilla Del Mal | Mighty Morphin | Episodio 41 🎬⚡",
          "Power Rangers Mighty Morphin: El Retorno ⚡",
          "Regreso Aliado Power Rangers Mighty Morphin ⚡",
          "La Abeja Gigante Ataca | Power Rangers Mighty Morphin ⚡",
          "Dos Cabezas Son Mejor | Mighty Morphin | E52 ⚡🎬",
          "La Conquista De Zack | Mighty Morphin | Ep 53 ⚡",
          "Truco O Trato | Mighty Morphin | Episodio Completo 🎃",
          "Power Rangers: Segunda Oportunidad 💥 | Mighty Morphin S01 E55",
          "Power Rangers Mighty Morphin: ¡Divide Y Vencerás! ⚡",
          "Power Rangers Mighty Morphin: ¡Dos Misiones Imposibles! ⚡",
          "Temporada Fútbol | Mighty Morphin | Episodio Completo 🏈⚡",
          "¡Supermutantes Atacan! Mighty Morphin Power Rangers ⚡",
          "Power Rangers Mighty Morphin: ¡Cumpleaños Épico! 🎉⚡",
          "Power Rangers Mighty Morphin: ¡El Motín! ⚡🔥",
          "El Motín 2️⃣ - Power Rangers Mighty Morphin ⚡",
          "Power Rangers Mighty Morphin: ¡El Motín Continúa! ⚡🔥",
          "Power Rangers: ¡Quiero Ser Ranger! ⚡ Mighty Morphin",
          "Power Rangers Mighty Morphin: Una Imagen Equivocada ⚡",
          "Power Rangers Mighty Morphin S2 ⚡ El Jardín Misterioso",
          "Isla Venus | Mighty Morphin Power Rangers en Español 🌴⚡",
          "Ranger Verde Desaparece | Mighty Morphin Power Rangers 💚⚡",
          "Power Rangers Mighty Morphin: ¡Ranger Verde en Peligro! 🔥⚡",
          "Tommy Desaparece 💔 | Power Rangers Mighty Morphin",
          "Luz Blanca Llega ⚡ | Mighty Morphin Power Rangers",
          "Power Rangers Luz Blanca Regresa 🌟⚡ Mighty Morphin",
          "Power Rangers Mighty Morphin: ¡Dos Por Uno! 🔥⚡",
          "Los Polos Opuestos | Mighty Morphin | S02E20 | 🎬⚡",
          "El Ejército De Monstruos De Zedd | Mighty Morphin | Completo | S02 | E21 | Power Rangers en Español",
          "Encuentro Ninja, Primera Parte | Mighty Morphin | Completo | S02 | E22 | Power Rangers en Español",
          "Encuentro Ninja, Segunda Parte | Mighty Morphin | Completo | S02 | E23 | Power Rangers en Español",
          "¡Monstruo Invade el Planeta! Power Rangers Mighty Morphin ⚡",
          "Power Rangers Mighty Morphin: Transferencia de Poder ⚡",
          "Power Rangers Mighty Morphin: ¡Transferencia de Poder! 🔥⚡",
          "Una Pareja para Adam | Mighty Morphin Episodio 29 🎬",
          "El Espejo Del Sufrimiento | Mighty Morphin | Episodio Completo | S02 E30 | Power Rangers en Español",
          "Power Rangers Mighty Morphin: ¿Ranger Falso? ⚡",
          "Power Rangers: ¡Batalla en Llamas! 🔥⚡ | Mighty Morphin | Power Rangers en Español",
          "Amigas Por Siempre | Mighty Morphin | Episodio Completo | S02 | E37 | Power Rangers en Español",
          "Aventura Marina | Mighty Morphin | Episodio Completo | S02 | E38 | Power Rangers en Español",
          "Un Viaje Al Pasado, P1 | Mighty Morphin | Episodio Completo | S02 | E39 | Power Rangers en Español",
          "La Boda, Segunda Parte | Mighty Morphin | Episodio Completo | S02 | E42 | Power Rangers en Español",
          "Green Ranger Regresa | Mighty Morphin | Episodio 44 ⚡",
          "Green Ranger Regresa 💚 | Mighty Morphin Power Rangers",
          "Batalla por la Presidencia | Mighty Morphin Power Rangers 🔥⚡",
          "Cautivos En Un Cuento, P1 | Mighty Morphin | Episodio Completo | S02 E48 | Power Rangers en Español",
          "Cautivos En Un Cuento, P2 | Mighty Morphin | Episodio Completo | S02 E49 | Power Rangers en Español",
          "Aventura En El Oeste, P1 | Mighty Morphin | Episodio Completo | S02 | E50 | Power Rangers en Español",
          "Aventura En El Oeste, P2 | Mighty Morphin | Episodio Completo | S02 | E51 | Power Rangers en Español",
          "Un Amigo en Problemas, 1 | Mighty Morphin | Episodio Completo | S03 | E01 | Power Rangers en Español",
          "Un Amigo en Problemas, 2 | Mighty Morphin | Episodio Completo | S03 | E02 | Power Rangers en Español",
          "Power Rangers: ¡Rescate Épico de Mighty Morphin! ⚡🔥 | Power Rangers en Español",
          "Batalla Ninja Épica | Power Rangers Mighty Morphin ⚡",
          "Batalla Ninja Épica Power Rangers Mighty Morphin ⚡🔥",
          "Líder por un Día | Mighty Morphin | Episodio Completo | S03 | E10 | Power Rangers en Español",
          "Detengan al Señor del Odio 1 | Mighty Morphin | Episodio Completo S03 E12 | Power Rangers en Español",
          "El Fin de Roba Rostros | Mighty Morphin | Episodio Completo | S03 | E14 | Power Rangers en Español",
          "La Poción del Amor | Mighty Morphin | Episodio Completo | S03 | E15 | Power Rangers en Español",
          "Operación Santa Claus | Mighty Morphin | Episodio Completo | S03 | E16 | Power Rangers en Español",
          "Operación Gatuna, 1 | Mighty Morphin | Episodio Completo | S03 | E17 | Power Rangers en Español",
          "Operación Gatuna, 2 | Mighty Morphin | Episodio Completo | S03 | E18 | Power Rangers en Español",
          "Power Rangers Mighty Morphin: Nuevos Zords ⚡🔥",
          "Nuevos Zords Mighty Morphin ⚡🤖 | Power Rangers",
          "Power Rangers Mighty Morphin: ¡Cambio de Zords Épico! 🦖⚡",
          "Power Rangers Mighty Morphin: ¡Sigue al Taxi! ⚡🚕",
          "Un Tono Diferente de Rosa 2 | Mighty Morphin | S03E24 🎬",
          "Ranger Rosa: Prueba Final ⚡ Mighty Morphin | Power Rangers",
          "Un Chimpancé al Frente | Mighty Morphin | Episodio Completo | S03 | E28 | Power Rangers en Español",
          "Power Rangers Mighty Morphin: Maestro Vile ⚡ | Español",
          "Power Rangers: El Sonido de Discordia ⚡ | Mighty Morphin S03 E32 | Power Rangers en Español",
          "Power Rangers Mighty Morphin (1995) | Pelicula Completa | Latino Full HD"
        ]
      }
    ]
  },
  {
    "id": "ranma",
    "emision": 1993,
    "titulo": "Ranma ½",
    "anyo": 1989,
    "fuentes": [
      {
        "nombre": "Doblatge català (El Millor Anime)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "ranma161cat"
        ]
      },
      {
        "nombre": "Doblatge català (Nettô-hen)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "urusei-yatsura-170-incursio-damor-el-romanticisme-no-te-fre-4540216-b-33.ia"
        ]
      },
      {
        "nombre": "Antena 3",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "ranma-anime-antena-3"
        ]
      }
    ]
  },
  {
    "id": "reboot",
    "emision": 1996,
    "titulo": "ReBoot",
    "original": "ReBoot",
    "anyo": 1994,
    "pais": "Canadá",
    "estudio": "Mainframe Entertainment",
    "sinopsis": "Dentro de un ordenador, el guardián Bob defiende la ciudad de Mainframe de los virus Megabyte y Hexadecimal. La primera serie hecha entera por ordenador.",
    "fuentes": [
      {
        "nombre": "Zona Retro (archive.org)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "39 capítulos",
        "tipo": "archive",
        "ids": [
          "no-tiene"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "rovello",
    "portada": "https://i.ytimg.com/vi/Pu8h-Bcs42g/hqdefault.jpg",
    "emision": 1999,
    "titulo": "Rovelló",
    "anyo": 1999,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Rovelló català capítol"
      }
    ]
  },
  {
    "id": "ruy-el-pequeno-cid",
    "emision": 1980,
    "titulo": "Ruy, el pequeño Cid",
    "anyo": 1980,
    "pais": "España · Japón",
    "estudio": "BRB Internacional / Nippon Animation",
    "episodios": 26,
    "sinopsis": "La infancia de Rodrigo Díaz de Vivar, el futuro Cid Campeador, contada en clave de aventura para niños en la Castilla del siglo XI.",
    "fuentes": [
      {
        "nombre": "Edición especial 25 aniversario",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "calidad": "DVDRemux (MKV original + MP4)",
        "tipo": "archive",
        "ids": [
          "ruy-el-pequeno-cid"
        ]
      }
    ]
  },
  {
    "id": "sailor-moon",
    "emision": 1995,
    "titulo": "Sailor Moon",
    "original": "Bishōjo Senshi Sailor Moon",
    "anyo": 1992,
    "fuentes": [
      {
        "nombre": "Sailor Moon en català (YouTube)",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLHecR03cJyy-cZgTJhj_oxuaLb-ICWk6g"
      },
      {
        "nombre": "Animelliure (català)",
        "idioma": [
          "ca"
        ],
        "soporte": "TV",
        "tipo": "archive",
        "ids": [
          "animelliure-sailor-moon"
        ]
      }
    ]
  },
  {
    "id": "sankuokai",
    "emision": 1984,
    "titulo": "Sankuokai",
    "original": "San Ku Kai",
    "anyo": 1978,
    "pais": "Japón",
    "estudio": "Toei",
    "sinopsis": "Serie japonesa de imagen real: rebeldes espaciales contra el imperio de los Stressos. Ciencia ficción de efectos de cartón piedra.",
    "fuentes": [
      {
        "nombre": "Zona Retro (archive.org)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "23 capítulos",
        "tipo": "archive",
        "ids": [
          "20230627_20230627_1947"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "she-ra",
    "portada": "https://i.ytimg.com/vi/TUyAP5KJfa8/hqdefault.jpg",
    "emision": 1987,
    "titulo": "She-Ra, la princesa del poder",
    "original": "She-Ra: Princess of Power",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "SHE-RA La Princesa del Poder   SERIE COMPLETA (YouTube · Polar)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-lista",
        "id": "PLSrYWRwvSFuShfiNsYko_Qi9l2yXdelwE"
      }
    ]
  },
  {
    "id": "sherlock-holmes",
    "portada": "https://i.ytimg.com/vi/2HDDvei0RSA/hqdefault.jpg",
    "emision": 1985,
    "titulo": "Sherlock Holmes",
    "original": "Meitantei Holmes",
    "anyo": 1984,
    "fuentes": [
      {
        "nombre": "🎬 SERIE  ANIME COMPLETA 🇯🇵 │ Sherlock Holmes (castellano) (YouTube · EL RINCÓN DE LAS CURIOSIDADES)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-videos",
        "ids": [
          "2HDDvei0RSA",
          "ZTbi5MPyeGk",
          "Sit-VX3yadY",
          "-YHinEA6R5Y",
          "sesm10g_-io",
          "21KWtgTYmxc",
          "JN9EfVw92ks",
          "BPs5Jm_NvZg",
          "gttb4NbzGdI",
          "LoRch6ipaT8",
          "7ppcOdzfAUs",
          "zvo7KoOZmao",
          "x3y7iwc2sro",
          "3VkPfkVZJU0",
          "B4lr-_m-D1E",
          "QMy9qerZ-cg",
          "pfCt-qzfw0A",
          "FEtq5caOOsY",
          "7CmHxklmPQQ",
          "pUOl64jeYZ0",
          "4sm58-iMU0Y",
          "2VYWL8cjCbA",
          "a5AwM-5pzMs",
          "ek7H6ATTItc",
          "KXr8ojL9GWQ",
          "CC-0R6zdx-c",
          "4XcD-KpkQso",
          "TNh1quk0EhY",
          "KH2pFBQoozE",
          "UKbCTMwVbL8",
          "zq9jzdbhilg",
          "wd7IHUB8Rbs",
          "MUzUAt4Xge0",
          "dzSHYmKBIBA",
          "AurmN0QpDXo",
          "lWDpdbGXRY0",
          "MLxpBdzW3Ck"
        ],
        "titulos": [
          "Sherlock Holmes  1x01  Las Cuatro Firmas",
          "⭐️ Everything you'll find in THE CURIOSITY CORNER │ With 𝓐 ٭𝓜 ٭⭐ a.m. officialaccount",
          "Sherlock Holmes  1x02  La corona de Mazzarino",
          "Sherlock Holmes  1x03  La Pequeña Cliente",
          "Sherlock Holmes  1x04  El Rapto De La Señora Hudson",
          "Sherlock Holmes  1x05  La Esmeralda Azul",
          "Sherlock Holmes  1x06  El Globo Verde",
          "Sherlock Holmes  1x07  La Estatua Robada",
          "Sherlock Holmes  1x08  La Rica Heredera",
          "Sherlock Holmes  1x09  El Tesoro Sumergido",
          "Sherlock Holmes  1x10  Los Acantilados De Dover",
          "Sherlock Holmes  1x11  Las Monedas Desaparecidas",
          "Sherlock Holmes  1x12  La Colección De Relojes",
          "Sherlock Holmes  1x13  El Vagón De Los Lingotes De Oro",
          "Sherlock Holmes  1x14  Las Langostas De Coral",
          "Sherlock Holmes  1x15  La Estatua De Moriarty",
          "Sherlock Holmes  1x16  La Espada Del Cruzado",
          "Sherlock Holmes  1x17  El Monstruo Del Tamesis",
          "Sherlock Holmes  1x18  Los Tres Estudiantes",
          "Sherlock Holmes  1x19  La Piedra De Roseta",
          "Sherlock Holmes  1x20  El Vuelo Del Dirigible",
          "Sherlock Holmes  1x21  El Caballo De La Reina",
          "Sherlock Holmes  1x22  La Maravillosa máquina volador",
          "Sherlock Holmes  1x23  El Papagayo Parlanchin",
          "Sherlock Holmes  1x24  La Campana Del Big Ben",
          "Sherlock Holmes  1x25  La Muñeca Francesa",
          "Sherlock Holmes  1x26  La Novia Desaparecida",
          "🎮 TODOS los personajes de la saga STREET FIGHTER",
          "🎮 ALL the characters from the MORTAL KOMBAT saga",
          "🎮 ALL characters in the TEKKEN saga",
          "🎮 COMPLETE METAL GEAR HISTORY │ Chronology │ Hideo Kojima",
          "📖 La divina comedia de Dante Alighieri │ COMPLETA",
          "🌏 Mark Antony and Cleopatra",
          "🌏 Leonardo Torres Quevedo │ Inventor │ Mathematician │ Engineer",
          "🎥 ALL DC movies and series that exist │ GUIDE",
          "🎥 TODAS las películas y series MARVEL que existen │ GUÍA",
          "🎥 5 Películas románticas ❤️ para ver en pareja │ parte 2"
        ],
        "lista": "PLyq8RHRc3jNjz1n_LW--Q8cFztS5hYcR6"
      }
    ]
  },
  {
    "id": "simbad",
    "portada": "https://i.ytimg.com/vi/3T5RcakdDeQ/hqdefault.jpg",
    "emision": 1985,
    "titulo": "Simbad",
    "original": "Arabian Nights: Sinbad no Bōken",
    "anyo": 1975,
    "fuentes": [
      {
        "nombre": "Cercar a YouTube",
        "idioma": [
          "ca"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Simbad català capítol"
      }
    ]
  },
  {
    "id": "snoopy-carlitos",
    "emision": 1990,
    "portada": "https://archive.org/services/img/snoopy-peanuts-luk-internacional",
    "titulo": "Snoopy y Carlitos (especiales)",
    "original": "Peanuts",
    "anyo": 1965,
    "pais": "Estados Unidos",
    "estudio": "Lee Mendelson / Bill Melendez",
    "fuentes": [
      {
        "nombre": "Especiales en castellano (Luk Internacional)",
        "idioma": [
          "es"
        ],
        "soporte": "DVD",
        "tipo": "archive",
        "ids": [
          "snoopy-peanuts-luk-internacional"
        ]
      }
    ]
  },
  {
    "id": "spiderman-94",
    "emision": 1995,
    "titulo": "Spider-Man: la serie animada",
    "original": "Spider-Man: The Animated Series",
    "anyo": 1994,
    "pais": "Estados Unidos",
    "estudio": "Marvel Films Animation",
    "sinopsis": "Peter Parker contra el Duende Verde, el Doctor Octopus, Venom y compañía, en la serie de los 90.",
    "fuentes": [
      {
        "nombre": "Zona Retro (archive.org)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "13 capítulos",
        "tipo": "archive",
        "ids": [
          "spiderman_202307"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "droids",
    "emision": 1987,
    "portada": "https://i.ytimg.com/vi/j5cXOxnAPKk/hqdefault.jpg",
    "titulo": "Star Wars: Droids",
    "original": "Star Wars: Droids – The Adventures of R2-D2 and C-3PO",
    "anyo": 1985,
    "pais": "Estados Unidos · Canadá",
    "estudio": "Nelvana / Lucasfilm",
    "sinopsis": "R2-D2 y C-3PO, antes de La guerra de las galaxias, pasando de amo en amo y de lío en lío por la galaxia.",
    "fuentes": [
      {
        "nombre": "Serie completa en español",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "14 capítulos",
        "tipo": "youtube-lista",
        "id": "PL0sMLIJ23m1qlQg1Kj8BtiSMPPjy1F0w5"
      }
    ]
  },
  {
    "id": "super-mario-world",
    "emision": 1992,
    "portada": "https://i.ytimg.com/vi/VcoGk2Kwc8s/hqdefault.jpg",
    "titulo": "Super Mario World",
    "original": "Super Mario World",
    "anyo": 1991,
    "pais": "Estados Unidos",
    "estudio": "DiC",
    "fuentes": [
      {
        "nombre": "Serie completa (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "13 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLtJ5SQv0nRR_j9l630WgHDTi6KElX-Ixe",
        "ids": [
          "VcoGk2Kwc8s",
          "qn3UN9eKEjY",
          "ZZxXFQdWKss",
          "gOSD4xlUUhg",
          "vQFjwD2STyQ",
          "iwg7GE_jhxc",
          "eJ6qPEQ7ibg",
          "FAB_-jiv_tg",
          "js1RKqvedrQ",
          "4QaGPaLqZRo",
          "bifUyGIKHhU",
          "Ab6QKeuEIn0",
          "fK4CvR_d768"
        ],
        "titulos": [
          "Super Mario World - Cap 01 - Venta De Fuego (Latino) [HQ]",
          "Super Mario World - Cap 02 - La Rueda (Latino) [HQ]",
          "Super Mario World - Cap 03 - Koopa Circo (Latino) [HQ]",
          "Super Mario World - Cap 04 - Fantasmas Juguetones (Latino) [HQ]",
          "Super Mario World - Cap 05 - El Koopa Ingrediente Secreto (Latino) [HQ]",
          "Super Mario World (Cap.6 - La cueva de navidad) Español",
          "Super Mario World - Cap 07 - Nacido Para Vagar (Latino) [HQ]",
          "Super Mario World - Cap 08 - Problemas Telefonicos (Latino) [HQ]",
          "Super Mario World - Cap 09 - Topos Comelones (Latino) [HQ]",
          "Super Mario World - Cap 10 - Roca Television (Latino) [HQ]",
          "Super Mario World (Cap.11 - El partido de futbol) Español",
          "Super Mario World (Cap.12 - Una pequeña leccion) Español",
          "Super Mario World Mama Luigi-Español Latino"
        ]
      }
    ]
  },
  {
    "id": "talespin",
    "emision": 1991,
    "portada": "https://archive.org/services/img/1302AS",
    "titulo": "TaleSpin",
    "original": "TaleSpin",
    "anyo": 1990,
    "pais": "Estados Unidos",
    "estudio": "Walt Disney Television Animation",
    "sinopsis": "Baloo, de El libro de la selva, convertido en piloto de carga de hidroavión en la ciudad de Cape Suzette.",
    "fuentes": [
      {
        "nombre": "LaserDisc americano",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "2 discos",
        "nota": "Edición americana en LaserDisc (inglés). Cada archivo es un disco entero, con 2 o 3 capítulos seguidos.",
        "tipo": "archive",
        "ids": [
          "1302AS",
          "1340AS"
        ]
      }
    ]
  },
  {
    "id": "thundercats",
    "emision": 1987,
    "titulo": "Thundercats",
    "original": "ThunderCats",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Castellano (serie completa)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "130 capítulos",
        "tipo": "archive",
        "ids": [
          "thundercats_202303"
        ]
      },
      {
        "nombre": "Maratón del sábado (GenWB Latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "Web",
        "calidad": "73 min",
        "tipo": "youtube-videos",
        "ids": [
          "YqEUjDDBA60"
        ],
        "titulos": [
          "Maratón del sábado por la mañana"
        ]
      }
    ]
  },
  {
    "id": "tiny-toons",
    "portada": "https://i.ytimg.com/vi/fRVSJHgex5w/hqdefault.jpg",
    "emision": 1992,
    "titulo": "Tiny Toons",
    "original": "Tiny Toon Adventures",
    "anyo": 1990,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Tiny Toons capítulo completo castellano"
      }
    ]
  },
  {
    "id": "tom-y-jerry",
    "emision": 1975,
    "portada": "https://i.ytimg.com/vi/SAaUjt0N-tA/hqdefault.jpg",
    "titulo": "Tom y Jerry",
    "original": "Tom and Jerry",
    "anyo": 1940,
    "pais": "Estados Unidos",
    "estudio": "MGM (Hanna y Barbera, después Gene Deitch y Chuck Jones)",
    "sinopsis": "El gato y el ratón que nunca dejan de perseguirse, en los cortos clásicos de los años 40 a 60. Casi sin diálogo.",
    "fuentes": [
      {
        "nombre": "Canal oficial Warner Bros. Classics",
        "idioma": [
          "en"
        ],
        "soporte": "Web",
        "calidad": "55 vídeos (recopilaciones y cortos)",
        "tipo": "youtube-videos",
        "ids": [
          "SAaUjt0N-tA",
          "A8jpLkXDXOk",
          "kxa1tJv2fdc",
          "DU8gsrvsa-I",
          "Gkysb_8N9os",
          "OBMBUks8zCE",
          "j-88jrkyszQ",
          "Ph7iu3xlpFY",
          "uaEQYtaJol4",
          "ED4jrBs2WEI",
          "I0rULIYGIn8",
          "7m_AMbIAqT4",
          "9fYNWfw1OcQ",
          "8OdMRdcIeII",
          "ONy9OXyj3aE",
          "_GE6zf_hH48",
          "mXhj7pVJjcU",
          "nEWS6FUW3DA",
          "AGD1moY4DZQ",
          "hx76uPpiaOk",
          "qsKqoYM7uk8",
          "YgDH-GhhqWU",
          "orf5ZtQjxm0",
          "SCrznOueqcs",
          "pEl3-0GHyoQ",
          "PGbHceB9KV8",
          "1rgtggI3lGs",
          "bURNHCymIvQ",
          "yop3Ts3bK8o",
          "dCFGntdhfdc",
          "gEr8N_lP5Yg",
          "KA7NKtLMuVc",
          "iIL8626KWaA",
          "wurbT0lbQ8E",
          "CGJdWxSbPe0",
          "SfAqDL7H3SY",
          "G1nPAY7FQb8",
          "4CU8h5f8TYY",
          "mkPLXTXY2WY",
          "8kk4Glh6bKY",
          "3MliWXf3aW0",
          "f-vwXP0XNXc",
          "y-HZZ-uutxw",
          "TmV-rvzAtxs",
          "jJfXKTIRUbs",
          "MUyWV16cGys",
          "UhKGGc2qV3A",
          "R8MmWAt7QRg",
          "DuvKvwdHyKU",
          "e8jh0_SLn2A",
          "IeMA6HpU7HQ",
          "riZ-WualjYA",
          "qDm3SaNjJdE",
          "hr8MJxHN4LE",
          "iSOBPFII0no"
        ],
        "titulos": [
          "1950's episodio largo | Classic capítulos completos",
          "Halloween recopilación",
          "episodio largo: The Best of Chuck Jones",
          "Nibbles recopilación",
          "Quiet Please! (1945 capítulo completo)",
          "Spike The Bulldog recopilación | capítulos completos",
          "recopilación | Vol. 1",
          "episodio largo: Golden Era Vol. 1",
          "recopilación | Vol. 2",
          "recopilación | Vol. 3",
          "recopilación | Vol. 4",
          "episodio largo: Golden Era Vol. 4",
          "recopilación | Vol. 5",
          "episodio largo: Golden Era Vol. 5",
          "episodio largo: Golden Era Vol. 6",
          "recopilación | Vol. 7",
          "episodio largo: Golden Era Vol. 7",
          "episodio largo: Golden Era Vol. 8",
          "recopilación | Vol. 9",
          "episodio largo: Golden Era Vol. 9",
          "recopilación | Vol. 10 | The Spike Series",
          "episodio largo: Golden Era Vol. 10",
          "recopilación | Vol. 11",
          "episodio largo recopilación | Vol. 11",
          "recopilación | Vol. 12",
          "episodio largo: Golden Era Vol. 12",
          "episodio largo: Golden Era Vol. 13",
          "episodio largo: Golden Era Vol. 14",
          "episodio largo: Golden Era Vol. 15",
          "Golden Era recopilación | Vol. 21",
          "recopilación | Vol. 22",
          "episodio largo: Golden Era Vol. 23",
          "recopilación Vol. 24",
          "recopilación Vol. 25",
          "recopilación Vol. 26",
          "recopilación | Vol. 27",
          "recopilación | Vol. 29 | capítulos completos",
          "recopilación | Vol. 30 | capítulos completos",
          "capítulos completos recopilación | Vol. 31",
          "capítulos completos recopilación | Vol. 32",
          "Golden Era recopilación | Vol. 33",
          "recopilación | Vol. 34",
          "Golden Era recopilación | Vol. 35",
          "Golden Era recopilación | Vol. 36",
          "capítulos completos recopilación | Vol. 39",
          "Quackers and Bird Friends recopilación | Vol. 40",
          "recopilación | Vol. 41",
          "recopilación | Vol. 42",
          "recopilación 1940's Episodes | Vol. 44",
          "Classic Episodes recopilación | Vol. 45",
          "recopilación | Vol. 46",
          "capítulo completo recopilación | Vol. 47",
          "capítulo completo recopilación | Vol. 48",
          "Golden Era recopilación | Vol. 49",
          "capítulo completo recopilación | Vol. 50"
        ]
      }
    ]
  },
  {
    "id": "transformers",
    "portada": "https://i.ytimg.com/vi/0-zJ8YshshE/hqdefault.jpg",
    "emision": 1986,
    "titulo": "Transformers",
    "original": "The Transformers",
    "anyo": 1984,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Transformers capítulo completo castellano"
      },
      {
        "nombre": "Serie completa (doblaje latino)",
        "idioma": [
          "es-419"
        ],
        "soporte": "TV",
        "calidad": "98 vídeos",
        "tipo": "youtube-videos",
        "lista": "PLEjxAprbfiEnpE-ZP-oi8WUmGb0tVpWVF",
        "ids": [
          "dH0qcziOwMo",
          "vOYHloN_RRk",
          "dz0ilud4sqE",
          "BTxj4q0JYx0",
          "OypOnbSuijI",
          "s6EbY8GulIw",
          "x5v-vM9A3LI",
          "aveK7TfxfS4",
          "gzBTd1Kq5gQ",
          "Rg_yAuYifdI",
          "BSPFR2btzYE",
          "utwDFlRfuMk",
          "StFkhQZzlpI",
          "3VWPLZkRLcg",
          "j8OltMpOeIY",
          "ayeOXID6ujg",
          "wk4ZZoCy82k",
          "FSE_tJRs3uI",
          "H1B37wI2YiI",
          "DF2hpSVmmHo",
          "3rgsg4dCnyw",
          "bBHCLHw5wQc",
          "KDZ-O8XJa2M",
          "bEhfcMCptTg",
          "b1P9KcouSaE",
          "-TRzMKrCQ9U",
          "KHwTpfUWYnY",
          "Fv6FUcvfKTQ",
          "6rrw66798K8",
          "njjEhVQaUqE",
          "XxJs0VapLSc",
          "NBSoOq4PUXU",
          "B3KaHG-ChBs",
          "2eQU38zd7ug",
          "Hkb4K5ctPuU",
          "81elRGp0dAs",
          "Csm3Bqe4WxU",
          "B7hfE3-rtiU",
          "so56cM41oQM",
          "INJnYNSmVZE",
          "G763X1LcTIQ",
          "Paulv8aTONE",
          "j4zibCqKS8s",
          "WeKj-lOjl6s",
          "75oXrrrXCNE",
          "G7cHPKz4jYg",
          "zkhs7HrCLvM",
          "SH2LU_b6vj0",
          "nAESWQ44U1I",
          "F5zGZN2sSWY",
          "OlIAtTgRYng",
          "nYtaxeSuq5A",
          "YhLo4Ki1GlM",
          "n84InWU4tLc",
          "Fof_bzGHHUQ",
          "SlL8bhq1ff0",
          "-w___-2R8WE",
          "HE5rHTUL2_s",
          "4ctu83ZvkRA",
          "5BUioiFElHo",
          "LyN5p9TFqUI",
          "HvT9MFUV_9w",
          "_pKVNBv6h8w",
          "2zuVfpmnMhM",
          "lSQyRFGqvug",
          "G1gwHcxLU8A",
          "CQQliky45mU",
          "HCuteqhyHvI",
          "pyv4XIRbl8Y",
          "qR9RalLQ3nw",
          "9PcF7C4jyrE",
          "e_d6ZniFzi8",
          "-nQuFXLQ0Wg",
          "XXuutZ2Czes",
          "RAi8dXTkyc0",
          "lIbxAlyCiaY",
          "uYusu2v0rHM",
          "BK7bbGKyZFI",
          "uSYARs7JF1s",
          "1D7Ak-jHyTg",
          "DHN5hTz254g",
          "EXDg2G3-kJI",
          "7Rj9Z9Kcg5Q",
          "uPH0rEoGw60",
          "w70pt2Dej-Q",
          "pJ_T6Ah-elo",
          "xqZJjXv18BQ",
          "gXPbJPw-ByU",
          "fq8lUyCyyso",
          "Ab0bBfuSSoo",
          "2Ra9J4C12E8",
          "K--fTRhDkb0",
          "GI6c9s-vXAc",
          "G2tTRX-y0qw",
          "8SJbOLVd4NU",
          "lbGFcEo135E",
          "ru4M3VW9NVE",
          "0pv3pGWk5mY"
        ],
        "titulos": [
          "T01E01 - Más de lo que ven los Ojos, (Parte I)",
          "T01E02 - Más de lo que ven los ojos, (Parte II)",
          "T01E03 - Más de lo que ven los ojos, (Parte III)",
          "T01E04 - Transporte Hacia el Olvido",
          "T01E05 - Rueden Para él",
          "T01E06 - Dividir y Conquistar",
          "T01E07 - Fuego en el Cielo",
          "T01E08 - S.O.S. Dinobots",
          "T01E09 - Fuego en la Montaña",
          "T01E10 - La Guerra de los Dinobots",
          "T01E11 - La Última Sentencia (Parte I) Lavado de Cerebro",
          "T01E12 - La Última Sentencia (Parte II) Búsqueda",
          "T01E13 - La Última Sentencia (Parte III) Despertar",
          "T01E14 - Cuenta Regresiva Hacia la Extinción",
          "T01E15 - Una Plaga de Insecticons",
          "T01E16 - Fuerte Guerra de Metal",
          "T02E17 - El Autobot Spike",
          "T02E18 - Cambiando a Gears",
          "T02E19 - La Ciudad de Acero",
          "T02E20 -  El Ataque de los Autobots",
          "T02E21 - Traidor",
          "T02E22 - El Inmobilizador",
          "T02E23 - La Carrera de los Autobots",
          "T02E24 - Atlantis, Levántate!",
          "T02E25 - El Día de las Máquinas",
          "T02E26 - La Entrada del Ave Nocturna",
          "T02E27 - El Problema de Optimus Prime",
          "T02E28 - El Núcleo",
          "T02E29 - El Síndrome Insecticon",
          "T02E30 - La Isla de los Dinobots (Parte I)",
          "T02E31 - La Isla de los Dinobots, (Parte II)",
          "T02E32 - El Maestro de los Constructores",
          "T02E33 - Autobot Fuera de Control",
          "T02E34 - Microbots",
          "T02E35 - El Plan Maestro de Megatron (Parte I)",
          "T02E36 - El Plan Maestro de Megatron (Parte II)",
          "T02E37 - La Deserción de los Dinobots (Parte I)",
          "T02E38 - La Deserción de los Dinobots (Parte II)",
          "T02E39 - El Blues de Blaster",
          "T02E40 - Un Caballero Decepticon en la Corte del Rey Arturo",
          "T02E41 - El Lago Dorado",
          "T02E42 - El Dios Gambit",
          "T02E43 - Hacer Tracks",
          "T02E44 - Juego de Niños",
          "T02E45 - El Jugador",
          "T02E46 - Buscar para Sobrevivir",
          "T02E47   El Secreto de Omega Supreme",
          "T02E48 - Kremzeek!",
          "T02E49 - El Cambio del Mar",
          "T02E50 - Triple Absorción",
          "T02E51 - El Blanco es Prime",
          "T02E52 - Auto-Bop",
          "T02E53 - Hacia la Búsqueda de Alpha Trion",
          "T02E54 - La Chica que Amó a Powerglide",
          "T02E55 - Hoist va a Hollywood",
          "T02E56 - La Llave Hacia el Vector Sigma (Parte I)",
          "T02E57 - La Llave Hacia el Vector Sigma (Parte II)",
          "T02E58 - Asalto Aéreo",
          "T02E59 - Amanecer de Guerra",
          "T02E60 - El Expreso Trans-Europeo",
          "T02E61 - Óxido Cósmico",
          "T02E62 - La Brigada de Starscream",
          "T02E63 - La Venganza de Bruticus",
          "T02E64 - Mascarada",
          "T02E65 - Telecomunicador Biotrónico Operacional",
          "T03E66 - Las 5 Caras De La Oscuridad (Parte I)",
          "T03E67 - Las 5 Caras De La Oscuridad (Parte II)",
          "T03E68 - Las 5 Caras De La Oscuridad (Parte III)",
          "T03E69 - Las 5 Caras De La Oscuridad (Parte IV)",
          "T03E70 - Las 5 Caras De La Oscuridad (Parte V)",
          "T03E71 - Vibración Asesina",
          "T03E72 - Caos",
          "T03E73 - Oscuro Despertar",
          "T03E74 - Siempre Es Un Largo Tiempo Para Regresar (La Ventana Del Tiempo)",
          "T03E75 - El Fantasma De Starscream",
          "T03E76 - Ladrón en la Noche",
          "T03E77 - Fiesta Sorpresa",
          "T03E78 - Paraíso Del Loco",
          "T03E79 - El Planeta de las Pesadillas",
          "T03E80 - El Fantasma En La Máquina",
          "T03E81 - El Mundo De Las Redes",
          "T03E82 - Carnicería En C-Menor",
          "T03E83 - El Diario De Los Quintesson",
          "T03E84 - El Arma Suprema",
          "T03E85 - La Gran Transmisión Del 2006",
          "T03E86 - Lucha o Muere",
          "T03E87 - El Morador En Las Profundidades",
          "T03E88 - Sólo Humano",
          "T03E89 - El Dinero Lo Es Todo",
          "T03E90 - El Nuevo Cerebro De Grimlock",
          "T03E91   El Llamado De Los Primitivos",
          "T03E92   El Rostro De Nijika",
          "T03E93   La Responsabilidad De Un Líder",
          "T03E94 - El Regreso De Optimus Prime (Parte I)",
          "T03E95 - El Regreso De Optimus Prime (Parte II)",
          "T04E96 - El Renacimiento (Parte I)",
          "T04E97 - El Renacimiento (Parte II)",
          "T04E98 - El Renacimiento (Parte III)"
        ]
      }
    ]
  },
  {
    "id": "ulises-31",
    "portada": "https://i.ytimg.com/vi/fns5R61QhhI/hqdefault.jpg",
    "emision": 1982,
    "titulo": "Ulises 31",
    "original": "Ulysse 31",
    "anyo": 1981,
    "fuentes": [
      {
        "nombre": "🎬 SERIE ANIME COMPLETA │ Ulises 31 (castellano) (YouTube · 𝓐 ٭𝓜 ٭⭐)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "Lista encontrada automáticamente en YouTube: comprueba que sea el doblaje que recuerdas.",
        "tipo": "youtube-videos",
        "ids": [
          "fns5R61QhhI",
          "ZTbi5MPyeGk",
          "TvORvNQRd0c",
          "iHR9bP299Zc",
          "9W7j936pxlk",
          "hTyrMwzw_uw",
          "43njHqB4vsU",
          "iwFeIi38lpk",
          "dV7i78Fxz3E",
          "AaWddUkz6x0",
          "jDrXJrqpDqw",
          "9sYy9BNjaSo",
          "cPrm2lP-2Dc",
          "kfpYNC67868",
          "aaOrHEZVdQk",
          "2wJ9HT8kfjM",
          "JSSYYn4mhkc",
          "edg47vjTKcY",
          "upheroeJHUc",
          "C2rqSuAnOyc",
          "ZtPyOJx_q4Q",
          "UP1ySCFynOI",
          "qpuYb8BYl2M",
          "xwx2sr6QF5c",
          "-oaGdgV2G7g",
          "CvluvFhJQgY"
        ],
        "titulos": [
          "Ulises 31 01 Ciclope o la Maldición de los DiosesSpanish EnglishDVDRipTusSeries comby enloslimites",
          "⭐️ Everything you'll find in THE CURIOSITY CORNER │ With 𝓐 ٭𝓜 ٭⭐ a.m. officialaccount",
          "Ulysses 31 02 The Lost Planet Spanish English DVDRip TusSeries com by enloslimites",
          "Ulises 31 03 HératosSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 04 Eolo o el Cofrecillo de los Vientos CósmicosSpanish EnglishDVDRipTusSeries comby enlosl",
          "Ulysses 31 05 Sisyphus or the Eternal Restart Spanish English DVDRip TusSeries com by enloslimites",
          "Ulises 31 06 The Wild Flowers Spanish English DVDRip TusSeries com by enloslimites",
          "Ulises 31 07 La Insurrección de los CompañerosSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 08 La EsfingeSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 09 El Dios del TiempoSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulysses 31 10 The Laestrygonians Spanish English DVDRip TusSeries com by enloslimites",
          "Ulises 31 11 El Sillón del OlvidoSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 12 Los Planetas OpuestosSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 13 La Laguna de los DoblesSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 14 El Tesoro de las SirenasSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 15 La Segunda ArcaSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 16 La Maga CirceSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 17 El laberinto del MinotauroSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 18 Nereo o la verdad  tragadaSpanish EnglishDVDRip by enloslimites & BitelchusTusSeries co",
          "Ulises 31 19 AtlasSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulysses 31 20 The Black Magician Spanish English DVDRip TusSeries com by enloslimites",
          "Ulises 31 21 Los rebeldes de LemnosSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 22 La ciudad de CórtexSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 23 CalypsoSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulises 31 25 Los devoradores de LotosSpanish EnglishDVDRipTusSeries comby enloslimites",
          "Ulysses 31 26 The Kingdom of Hades Spanish English DVDRip TusSeries com by enloslimites"
        ],
        "lista": "PL9l0u6jVrDr4vfkQgWtAS8HDhFIrYRv5u"
      },
      {
        "nombre": "Archive.org (Zona Retro)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "20 capítulos",
        "tipo": "archive",
        "ids": [
          "ulises31"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      }
    ]
  },
  {
    "id": "vicky-el-vikingo",
    "emision": 1977,
    "titulo": "Vicky el vikingo",
    "original": "Vicky the Viking",
    "anyo": 1974,
    "fuentes": [
      {
        "nombre": "Capítulos en castellano",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "calidad": "14 capítulos",
        "tipo": "archive",
        "ids": [
          "vicky-el-vikingo-capitulo-1-la-apuesta"
        ]
      }
    ]
  },
  {
    "id": "visionarios",
    "emision": 1989,
    "portada": "https://archive.org/services/img/visionaries-kotml-1440x1080p",
    "titulo": "Visionarios",
    "original": "Visionaries: Knights of the Magical Light",
    "anyo": 1987,
    "pais": "Estados Unidos",
    "estudio": "Sunbow / Marvel Productions",
    "sinopsis": "En el planeta Prysmos, la magia sustituye a la tecnología, y los Caballeros Espectrales luchan contra los Señores Oscuros con sus tótems holográficos.",
    "fuentes": [
      {
        "nombre": "Serie en 1080p (remasterizada)",
        "idioma": [
          "en"
        ],
        "soporte": "Web",
        "calidad": "1440×1080",
        "tipo": "archive",
        "ids": [
          "visionaries-kotml-1440x1080p"
        ]
      },
      {
        "nombre": "LaserDisc PAL",
        "idioma": [
          "en"
        ],
        "soporte": "LaserDisc",
        "calidad": "disco PAL",
        "tipo": "archive",
        "ids": [
          "visionaries-disc-1"
        ]
      }
    ]
  },
  {
    "id": "x-men",
    "portada": "https://i.ytimg.com/vi/cSknusmThnA/hqdefault.jpg",
    "emision": 1994,
    "titulo": "X-Men",
    "original": "X-Men: The Animated Series",
    "anyo": 1992,
    "fuentes": [
      {
        "nombre": "Serie animada 1992 (Zona Retro)",
        "idioma": [
          "es"
        ],
        "soporte": "TV",
        "calidad": "13 capítulos",
        "tipo": "archive",
        "ids": [
          "20230516_20230516_2048"
        ],
        "nota": "Copia de Zona Retro en archive.org: no sé si el doblaje es el de España o el latino."
      },
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "X-Men capítulo completo castellano"
      }
    ]
  }
];
