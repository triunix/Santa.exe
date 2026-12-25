# SANTA.EXE — Operación Navidad

Experiencia web estática de exploración navideña construida con Astro, CSS, SVG y JavaScript nativo. No utiliza servicios externos, APIs ni cuentas. El nombre elegido se guarda en el `localStorage` del dispositivo; coleccionables y récords usan `sessionStorage`.

## Desarrollo

```sh
npm install
npm run dev
```

## Producción

```sh
npm run build
npm run preview
```

Para publicar, configura `PUBLIC_SITE_URL` con la URL final del sitio antes de compilar. Si se deja vacía, no se genera una URL canónica inventada. Los metadatos sociales usan la ilustración local `public/og-santa.svg`.

## Controles y secretos

- Usa la navegación superior para abrir la central, el rastreador, las incidencias, los juegos y el expediente.
- En la central puedes arrastrar a Chip, Rodolfo, Pixel o Bombón para descubrir objetos; en teclado, enfoca un personaje y muévelo con las flechas.
- En el primer juego muévete con las flechas y salta con espacio; también hay botones táctiles. En el segundo, toca o haz clic en los objetos que caen.
- Interactúa con las figuras y los objetos de la central. Cinco clics en Rodolfo, tres pulsaciones en el terminal, el regalo oculto y el botón rojo esconden sorpresas.
- El código de teclado `CAOS` activa un evento secreto.
- La melodía chiptune y los efectos son opcionales, se sintetizan en el navegador y no se reproducen antes de que el visitante los active.
- El nombre se guarda únicamente en el navegador, aparece en el expediente y puede cambiarse o borrarse desde esa sección. No se envía a ningún servidor.
- Los objetos encontrados y los récords duran solo la sesión y se guardan en `sessionStorage`.

Los sprites pixelados originales están en `public/sprites/`. Las imágenes JPG de `iluctraciones-referencia/` se conservan como material de inspiración y no son dependencias del sitio.
