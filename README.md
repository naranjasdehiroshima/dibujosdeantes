# Dibujos de Antes

Una web privada y familiar para ver juntas, en un solo sitio, las series de dibujos de los 80 y los 90 que ya están publicadas en Internet Archive y YouTube. No aloja ningún vídeo: solo los enlaza y los reproduce desde donde están. Es sin ánimo de lucro y no se difunde (lleva `noindex` y un `robots.txt` que pide a los buscadores que no la indexen).

## Qué hay

- **index.html**: el catálogo, con filtros por idioma y soporte, la ficha de cada serie con sus versiones (idioma o copia) y la lista de capítulos. Recuerda por dónde ibas, pasa solo al capítulo siguiente y deja elegir entre la calidad original y la ligera.
- **tele.html**:
  - *La tele de los 70*: un televisor naranja *space age* sobre pie cromado, en blanco y negro por defecto (el botón B/N lo pasa a color).
  - *La tele de los 80*: un mueble de madera con dial de canales y la programación en papel de periódico.
  - *La tele de los 90*: una tele negra con vídeo VHS, mando a distancia y la guía en teletexto.
  - *Videoclub*: las series como cintas en estanterías. Al pinchar una, se pone en su tele.
  - Teclado: ↑/↓ cambia de canal, ←/→ de capítulo, espacio pausa, F pantalla completa, y los números van directo a un canal.
- **catalogo.js**: la lista de series. **Es el único archivo que hace falta tocar.**
- **nucleo.js**: el código que comparten las dos páginas.

## Publicarla en GitHub Pages

1. Crea un repositorio (por ejemplo `dibujos`) y sube los archivos de esta carpeta.
2. Ve a Settings → Pages → *Deploy from a branch* → `main` / root.
3. Queda en `https://TU-USUARIO.github.io/dibujos/`.

Si prefieres que el repositorio no esté a la vista, ten en cuenta que GitHub Pages desde un repositorio privado necesita una cuenta de pago. Con uno público, la web solo la encuentra quien tenga el enlace.

## Añadir series

- Desde la web: **Buscar en archive.org** → *Previsualizar* → *Copiar para el catálogo*, y pegas lo copiado en `catalogo.js`.
- Desde la ficha de una serie: **Buscar más partes** busca otros items de quien subió el material y con el mismo título. Lo que marques se añade solo en tu navegador, y con *Copiar ids* lo pasas al catálogo para todos.
- Una lista de YouTube: `{ tipo: "youtube-lista", id: "PL..." }`, con el texto que va después de `list=` en el enlace.
- `emision` es el año en que se vio en España, y decide en qué tele sale (80 o 90).

## Avisos

- Si el original tiene varias pistas de audio (castellano, català…), el navegador solo reproduce la primera. Para tener las demás hay que descargar el original.
- Las listas de YouTube marcadas como «encontrada automáticamente» conviene revisarlas, porque algún doblaje podría no ser el de España.
- Las series «pendientes» todavía no tienen vídeo localizado: solo un botón que busca en YouTube.

## Efecto CRT y carátulas

- **Efecto CRT:** el botón «Efecto CRT» de la tele (o la tecla C) lo quita o lo pone. La tele de los 80 parpadea, tiene una franja de luz que va bajando y de vez en cuando la imagen da un salto. La de los 90 tiene, de vez en cuando, las rayas de tracking del vídeo. El reproductor del catálogo tiene su propio botón «📺 CRT». Si el sistema tiene activado «reducir movimiento», las animaciones se apagan.
- **Carátulas del videoclub:** guarda escaneos de VHS o Beta en `caratulas/` con el ID de la serie (por ejemplo `caratulas/heidi.jpg`), o pon `caratula: "https://…"` en `catalogo.js`. En `caratulas/LEEME.txt` está la lista de IDs.

## Cine en VHS y tráilers

- **cine.js:** 269 películas comerciales de los 70, 80 y 90, ordenadas por género. Hay 160 en castellano de España (VHS de videoclub o de venta, y emisiones de TVE, Tele 5 y Antena 3 con sus anuncios), 4 en catalán (emisiones de TV3) y 100 con doblaje latino. Salen sobre todo de la cuenta *Sin Rebobinar* de archive.org y de búsquedas revisadas a mano, en las que se quitaron grabaciones caseras, programas, series y contenido adulto.
- En el **Videoclub → Cine en VHS**, cada cinta se pone en la tele de su década. Las rutas son `tele.html#cine80/5/play`, etc.
- **Tráilers:** tres canales de listas de YouTube, uno con tráilers de los 80 en castellano y dos con originales de los 80 y de los 90.
- Para añadir una película, pon `{ "id": "identificador-de-archive", "titulo": "…", "anyo": 1985, "idioma": "es", "origen": "VHS de videoclub", "genero": "Aventuras" }` dentro de `pelis` en `cine.js`.

## Televisión

`tele.html#tv/1` lleva a una tele de los 90 con canales de televisión de verdad, que se configuran en `cine.js` → `tele`:
- **Zapping 1980–2000:** 113 cintas grabadas de TVE, Antena 3, Telecinco y las autonómicas. Cada vez caes en una cinta y en un momento al azar, y el botón «🔀 Zapping» salta a otra.
- **Pressing Catch** (TVE, 1990–92), **Cine de la tele con anuncios**, **Cinema a TV3**, **La Bola de Cristal** y **Planeta Imaginario**.
- Los canales con `"zapping": true` funcionan al azar. Los demás siguen el orden y recuerdan por dónde ibas.
