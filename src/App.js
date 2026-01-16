import React, { useState } from 'react';
import './App.css';

// Componentes
import PlayerCard from './components/PlayerCard';
import TableroCentral from './components/TableroCentral';
import Controles from './components/Controles';

// Imágenes
import gojoImg from './img/gojoSatoru.webp';
import sukunaImg from './img/ryomenSukuna.webp';

// Sonido
import blackFlashSound from './sounds/blackFlash.mp3';

function App() {
  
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

  const [p1, setP1] = useState(INITIAL_GAME.p1);
  const [p2, setP2] = useState(INITIAL_GAME.p2);
  const [fase, setFase] = useState('esperando');
  const [statActual, setStatActual] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // Gestión de Eventos de Botones
  const handlePelea = () => {
    const atributos = ['fuerza', 'tecnica', 'energia'];
    const seleccion = atributos[Math.floor(Math.random() * atributos.length)];
    setStatActual(seleccion);
    setFase('listo');
    setMensaje("¡TIRAR DADOS!"); // Mensaje simple para probar
    
    setP1(prev => ({ ...prev, dado: 0, total: 0 }));
    setP2(prev => ({ ...prev, dado: 0, total: 0 }));
  };

  // Lógica de Resolución de la Pelea
  const handleResolucion = () => {
    const roll1 = Math.floor(Math.random() * 100) + 1;
    const roll2 = Math.floor(Math.random() * 100) + 1;

    const total1 = p1.stats[statActual] + roll1;
    const total2 = p2.stats[statActual] + roll2;

    let vidas1 = p1.vidas;
    let vidas2 = p2.vidas;
    let msg = "";

    const diferencia = Math.abs(total1 - total2);

    // Lógica de Black Flash: Si la diferencia es mayor a 60, activar efecto
    const esBlackFlash = diferencia > 60; 

    // DEBUG EN CONSOLA
    console.log(`Diferencia: ${diferencia}, BlackFlash: ${esBlackFlash}`);

    if (esBlackFlash) {
      console.log("Intentando reproducir audio..."); // DEBUG EN CONSOLA
      const audio = new Audio(blackFlashSound);
      audio.volume = 0.3; // Volumen 30%
      audio.play().catch(error => {
        console.error("ERROR DE AUDIO:", error);
      });
    }

    if (total1 > total2) {
      vidas2--;
      if (esBlackFlash) {
        msg = "¡Destello Negro de Gojo! ¡Gojo recupera vida!";
        if (vidas1 < 3) vidas1++;
      } else {
        msg = "Gojo golpea con Rojo.";
      }
    } else if (total2 > total1) {
      vidas1--;
      if (esBlackFlash) {
        msg = "¡Destello Negro de Sukuna! ¡Se fortalece a sí mismo!";
        if (vidas2 < 3) vidas2++;
      } else {
        msg = "Sukuna golpea con Desmantelar.";
      }
    } else {
      msg = "¡Choque de dominios! Nadie recibe daño.";
    }

    // Actualizamos Estados
    setP1(prev => ({ ...prev, dado: roll1, total: total1, vidas: vidas1 }));
    setP2(prev => ({ ...prev, dado: roll2, total: total2, vidas: vidas2 }));
    
    // Lógica de Renderizado de Texto
    console.log("Nuevo Mensaje:", msg); // DEBUG

    if (vidas1 <= 0 || vidas2 <= 0) {
      setFase('gameover');
      setMensaje(vidas1 <= 0 ? "¡Gana Ryomen Sukuna!" : "¡Gana Gojo Satoru!");
    } else {
      setFase('resultado');
      setMensaje(msg); // Aquí se actualiza el texto
      
      const tiempoEspera = esBlackFlash ? 4000 : 2500;
      setTimeout(() => {
        setFase('esperando');
        setStatActual(null);
        setMensaje(""); // Se borra tras el tiempo
      }, tiempoEspera);
    }
  };

  const handleReiniciar = () => {
    setP1(INITIAL_GAME.p1);
    setP2(INITIAL_GAME.p2);
    setFase('esperando');
    setStatActual(null);
    setMensaje("");
  };

  return (
    <div className="app-container">
      {/* Usamos sans-serif de respaldo en el título por si la fuente falla */}
      <h1 style={{ fontFamily: 'Satoru Kaisen, sans-serif', color: '#fff', fontSize: '3rem', margin: '0 0 20px 0', textAlign: 'center' }}>
        JUJUTSU BATTLE
      </h1>

      <div className="game-board">
        <PlayerCard 
          player={p1} 
          fase={fase} 
          statActiva={statActual} 
          esGanador={fase === 'gameover' && p1.vidas > 0}
        />

        <TableroCentral statActual={statActual} mensaje={mensaje} />

        <PlayerCard 
          player={p2} 
          fase={fase} 
          statActiva={statActual}
          esGanador={fase === 'gameover' && p2.vidas > 0}
        />
      </div>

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