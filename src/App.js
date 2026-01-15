import React, { useState } from 'react';
import './App.css';

// Importamos nuestros componentes (las piezas del lego)
import PlayerCard from './components/PlayerCard';
import TableroCentral from './components/TableroCentral';
import Controles from './components/Controles';

// Importamos las imágenes para que React las procese bien
import gojoImg from './img/gojoSatoru.webp';
import sukunaImg from './img/ryomenSukuna.webp';

function App() {
  
  /* * 1. CONFIGURACIÓN INICIAL
   * Aquí definimos cómo empieza el juego: nombres, fotos y stats.
   * Es como preparar el tablero antes de jugar.
   */
  const INITIAL_GAME = {
    p1: {
      nombre: "SATORU GOJO",
      img: gojoImg, 
      stats: { fuerza: 70, tecnica: 95, energia: 90 },
      vidas: 3,
      dado: 0,
      total: 0
    },
    p2: {
      nombre: "RYOMEN SUKUNA",
      img: sukunaImg, 
      stats: { fuerza: 95, tecnica: 80, energia: 85 },
      vidas: 3,
      dado: 0,
      total: 0
    }
  };

  /* * 2. LA MEMORIA DEL JUEGO (ESTADOS)
   * 'useState' es la memoria a corto plazo de la app.
   * Si cambiamos estos valores, la pantalla se redibuja automáticamente.
   */
  const [p1, setP1] = useState(INITIAL_GAME.p1); // Estado del jugador 1
  const [p2, setP2] = useState(INITIAL_GAME.p2); // Estado del jugador 2
  
  // Controla en qué momento estamos: 'esperando', 'listo' (para tirar dado), 'resultado' o 'gameover'
  const [fase, setFase] = useState('esperando'); 
  
  // Guarda qué característica se eligió (ej: "fuerza")
  const [statActual, setStatActual] = useState(null);
  
  // Guarda el texto que sale en rojo en el centro (ej: "¡Gojo gana!")
  const [mensaje, setMensaje] = useState("");


  /* * 3. FUNCIÓN: BOTÓN DE PELEA
   * Se encarga de elegir aleatoriamente por qué van a luchar.
   */
  const handlePelea = () => {
    const atributos = ['fuerza', 'tecnica', 'energia'];
    
    // Elegimos un número al azar (0, 1 o 2) para sacar un atributo del array
    const seleccion = atributos[Math.floor(Math.random() * atributos.length)];
    
    // Guardamos la elección en la memoria
    setStatActual(seleccion);
    setFase('listo'); // Cambiamos la fase para habilitar el botón de "Resolución"
    setMensaje("¡Listos para lanzar dados!");
    
    // Reiniciamos los dados a 0 visualmente para la nueva ronda
    setP1(prev => ({ ...prev, dado: 0, total: 0 }));
    setP2(prev => ({ ...prev, dado: 0, total: 0 }));
  };

  /* * 4. FUNCIÓN: BOTÓN DE RESOLUCIÓN
   * Aquí ocurre la magia matemática del juego.
   */
  const handleResolucion = () => {
    // Generamos números aleatorios del 1 al 100
    const roll1 = Math.floor(Math.random() * 100) + 1;
    const roll2 = Math.floor(Math.random() * 100) + 1;

    // Sumamos: Lo que tiene el personaje en esa stat + el dado
    const total1 = p1.stats[statActual] + roll1;
    const total2 = p2.stats[statActual] + roll2;

    // Copiamos las vidas actuales para poder restarlas si hace falta
    let vidas1 = p1.vidas;
    let vidas2 = p2.vidas;
    let msg = "";

    // Comparamos quién sacó más puntuación
    if (total1 > total2) {
      vidas2--; // Pierde vida Sukuna
      msg = "¡Gojo impacta con Vacío Infinito!";
    } else if (total2 > total1) {
      vidas1--; // Pierde vida Gojo
      msg = "¡Sukuna usa Desmantelar!";
    } else {
      msg = "¡Choque de Energías! Empate.";
    }

    // Actualizamos la memoria (Estado) con los nuevos datos
    setP1(prev => ({ ...prev, dado: roll1, total: total1, vidas: vidas1 }));
    setP2(prev => ({ ...prev, dado: roll2, total: total2, vidas: vidas2 }));
    
    // Comprobamos si alguien ha muerto (0 vidas)
    if (vidas1 <= 0 || vidas2 <= 0) {
      setFase('gameover'); // Fin del juego
      setMensaje(vidas1 <= 0 ? "¡SUKUNA GANA EL DUELO!" : "¡GOJO ES EL MÁS FUERTE!");
    } else {
      // Si nadie murió, mostramos el resultado...
      setFase('resultado');
      setMensaje(msg);
      
      // ...y esperamos 2.5 segundos antes de limpiar el tablero para la siguiente ronda
      setTimeout(() => {
        setFase('esperando');
        setStatActual(null);
        setMensaje("");
      }, 2500);
    }
  };

  // Función simple para volver todo al principio
  const handleReiniciar = () => {
    setP1(INITIAL_GAME.p1);
    setP2(INITIAL_GAME.p2);
    setFase('esperando');
    setStatActual(null);
    setMensaje("");
  };

  /* * 5. LO QUE SE VE EN PANTALLA (RENDER)
   * Aquí "pintamos" los componentes usando los datos de la memoria.
   */
  return (
    <div className="app-container">
      <h1 style={{ fontFamily: 'Creepster', color: '#fff', fontSize: '3rem', margin: '0 0 20px 0' }}>
        JUJUTSU KAISEN BATTLE
      </h1>

      <div className="game-board">
        {/* Carta de Gojo */}
        <PlayerCard 
          player={p1} 
          fase={fase} 
          statActiva={statActual} 
          esGanador={fase === 'gameover' && p1.vidas > 0}
        />

        {/* Panel del medio (VS y mensajes) */}
        <TableroCentral statActual={statActual} mensaje={mensaje} />

        {/* Carta de Sukuna */}
        <PlayerCard 
          player={p2} 
          fase={fase} 
          statActiva={statActual}
          esGanador={fase === 'gameover' && p2.vidas > 0}
        />
      </div>

      {/* Botonera de abajo */}
      <Controles 
        fase={fase} 
        onPelear={handlePelea} 
        onResolver={handleResolucion}
        onReiniciar={handleReiniciar}
      />
    </div>
  );
}

export default App;