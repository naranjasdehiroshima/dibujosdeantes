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
        "nombre": "Castellano — buscar en YouTube (canal oficial BRB)",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "nota": "BRB tiene la serie completa en YouTube. Pega aquí el ID de su lista para verla dentro de la web.",
        "tipo": "youtube-busqueda",
        "q": "D'Artacán y los tres mosqueperros capítulo completo"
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
    "id": "abeja-maya",
    "portada": "https://i.ytimg.com/vi/Zaku2z-zmUc/hqdefault.jpg",
    "emision": 1978,
    "titulo": "La abeja Maya",
    "original": "Mitsubachi Māya no Bōken",
    "anyo": 1975,
    "fuentes": [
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
    "id": "bateadores",
    "portada": "https://i.ytimg.com/vi/YisLh_LQ7Cs/hqdefault.jpg",
    "emision": 1990,
    "titulo": "Bateadores",
    "original": "Touch",
    "anyo": 1985,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Bateadores capítulo completo castellano"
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
    "id": "inspector-gadget",
    "caratula": "https://iiif.archive.org/image/iiif/3/coleccion-de-caratula-de-vhs-beta%2FINSPECTOR_GADGET_VHS.JPG/full/420,/0/default.jpg",
    "portada": "https://i.ytimg.com/vi/RNG0f8t7VB0/hqdefault.jpg",
    "emision": 1985,
    "titulo": "Inspector Gadget",
    "anyo": 1983,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Inspector Gadget capítulo completo castellano"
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
    "id": "erase-espacio",
    "portada": "https://i.ytimg.com/vi/OcFAYKxK_eI/hqdefault.jpg",
    "emision": 1983,
    "titulo": "Érase una vez... el espacio",
    "original": "Il était une fois... l'espace",
    "anyo": 1982,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Érase una vez... el espacio capítulo completo castellano"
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
    "id": "garfield",
    "portada": "https://i.ytimg.com/vi/UDuqXbunCvc/hqdefault.jpg",
    "emision": 1991,
    "titulo": "Garfield y sus amigos",
    "original": "Garfield and Friends",
    "anyo": 1988,
    "fuentes": [
      {
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "Garfield y sus amigos capítulo completo castellano"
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
        "nombre": "Buscar en YouTube",
        "idioma": [
          "es"
        ],
        "soporte": "Web",
        "tipo": "youtube-busqueda",
        "q": "El laboratorio de Dexter capítulo completo castellano"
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
    "id": "rei-artur",
    "portada": "https://i.ytimg.com/vi/FmCTa-Hu_FY/hqdefault.jpg",
    "emision": 1985,
    "titulo": "El rei Artur",
    "original": "Entaku no Kishi Monogatari: Moero Arthur",
    "anyo": 1979,
    "fuentes": [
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
    "id": "llibre-selva",
    "portada": "https://i.ytimg.com/vi/ivKAgSVMvrI/hqdefault.jpg",
    "emision": 1990,
    "titulo": "El llibre de la selva",
    "original": "Janguru Bukku Shōnen Mowgli",
    "anyo": 1989,
    "fuentes": [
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
  }
];
