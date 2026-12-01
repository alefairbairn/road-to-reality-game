# Bitácora

Juego-taller para Alejandro. Diez estaciones cortas, alternando matemática y física, con un dibujo para mover, un cierre para abrir la siguiente y un chat de preguntas ya escritas.

Está inspirado en los temas de *The Road to Reality*, de Roger Penrose. Los textos, los dibujos y los ejercicios son originales: no son del libro.

No hay cuenta, no hay servidor y no se llama a ninguna API. El progreso queda en este navegador (`localStorage`, clave `bitacora-alejandro-v1`).

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí la dirección que muestra Vite, casi siempre http://localhost:5173.

## Cómo armar la versión lista

```bash
npm run build
```

El resultado queda en `dist/`. Este repositorio no despliega esa carpeta a ningún lado.

## Estaciones

1. El plano que se deja tocar — matemática
2. El reloj que viaja — física
3. La balanza de la ecuación — matemática
4. Dos puertas y un patrón — física
5. La pendiente que cambia — matemática
6. Dos cohetes y un tope — física
7. Girar al multiplicar por i — matemática
8. La flecha y la chance — física
9. El área hecha de rectángulos — matemática
10. El color que alcanza — física

## Carpetas

- `src/components` — mapa, estación y chat
- `src/visuals` — el dibujo interactivo de cada estación
- `src/content.ts` — textos y preguntas preparadas
- `public` — ícono
