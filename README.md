# Minijuego JJK

Pequeño minijuego de RNG por turnos con temática de *Jujutsu Kaisen*, hecho con React. Dos luchadores se enfrentan tirando dados y gana el que consiga el total más alto en cada ronda.

## Cómo se juega

1. En el menú de inicio pulsas empezar y eliges un luchador para cada jugador: Satoru Gojo, Ryomen Sukuna o Choso Kamo.
2. Cada luchador tiene tres stats: **fuerza**, **técnica** y **energía**.
3. En cada ronda se sortea qué stat cuenta. Cada jugador tira un dado de 1 a 100 y se le suma el stat elegido.
4. El que tenga el total más alto quita una vida al otro. Cada jugador empieza con 3 vidas.
5. Si la diferencia entre los dos totales es mayor de 60 se activa un **Destello Negro**: suena un efecto de sonido, sale un mensaje propio del personaje y el ganador recupera una vida (hasta un máximo de 3).
6. La partida acaba cuando uno se queda sin vidas. Puedes reiniciar o volver al menú.

## Tecnologías

- React 19 con Create React App (`react-scripts`)
- CSS propio, con una fuente personalizada (`SatoruKaisen`)
- Estado con hooks (`useState`), sin librerías externas de estado

## Cómo ejecutarlo

Necesitas Node.js instalado.

```bash
git clone https://github.com/RTNova/Minijuego-JJK.git
cd Minijuego-JJK
npm install
npm start
```

Se abre en `http://localhost:3000`.

Otros comandos:

```bash
npm test        # tests
npm run build   # build de producción en /build
```

## Estructura

```
src/
├── App.js                 # navegación entre menú, selector y juego
├── personajesData.js      # stats, imágenes y frases de cada personaje
├── components/
│   ├── MenuInicio.js
│   ├── SelectorPersonajes.js
│   ├── Juego.js           # lógica de las rondas y del Destello Negro
│   ├── PlayerCard.js      # tarjeta de cada jugador (vidas, dado, total)
│   ├── TableroCentral.js
│   └── Controles.js
├── fonts/
└── img/
```

## Añadir un personaje

Añade un objeto nuevo a la lista de `src/personajesData.js` con su imagen, sus stats, la frase de ataque, el mensaje de Destello Negro y un color. Aparece solo en el selector.

## Ideas pendientes

- Más personajes y stats distintos por personaje.
- Modo contra la máquina.
- Desplegarlo en Vercel para jugarlo desde el móvil.

---

Proyecto hecho por diversión. Los personajes e imágenes pertenecen a sus autores originales.
