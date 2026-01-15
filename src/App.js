import React, { useState } from 'react';
import './App.css'; // Mantenemos el CSS global

// Importamos solo los componentes principales
import PlayerCard from './components/PlayerCard';
import TableroCentral from './components/TableroCentral';
import Controles from './components/Controles';

function App() {
  // --- CONFIGURACIÓN INICIAL (Jujutsu Kaisen) ---
  const INITIAL_GAME = {
    p1: {
      nombre: "SATORU GOJO",
      img: "https://i.pinimg.com/564x/6c/a2/ce/6ca2ce137256221516a5b6574f26034f.jpg",
      stats: { fuerza: 70, tecnica: 95, energia: 90 },
      vidas: 3,
      dado: 0,
      total: 0
    },
    p2: {
      nombre: "RYOMEN SUKUNA",
      img: "https://i.pinimg.com/736x/d4/ec/33/d4ec339174f4b235940d99532644268e.jpg",
      stats: { fuerza: 95, tecnica: 80, energia: 85 },
      vidas: 3,
      dado: 0,
      total: 0
    }
  };

  // --- ESTADOS ---
  const [p1, setP1] = useState(INITIAL_GAME.p1);
  const [p2, setP2] = useState(INITIAL_GAME.p2);
  const [fase, setFase] = useState('esperando'); // esperando | listo | resultado | gameover
  const [statActual, setStatActual] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // --- FUNCIONES / HANDLERS ---
  const handlePelea = () => {
    const atributos = ['fuerza', 'tecnica', 'energia'];
    const seleccion = atributos[Math.floor(Math.random() * atributos.length)];
    setStatActual(seleccion);
    setFase('listo');
    setMensaje("¡Listos para lanzar dados!");
    
    // Resetear visuales de la ronda anterior
    setP1(prev => ({ ...prev, dado: 0, total: 0 }));
    setP2(prev => ({ ...prev, dado: 0, total: 0 }));
  };

  const handleResolucion = () => {
    const roll1 = Math.floor(Math.random() * 100) + 1;
    const roll2 = Math.floor(Math.random() * 100) + 1;

    const total1 = p1.stats[statActual] + roll1;
    const total2 = p2.stats[statActual] + roll2;

    let vidas1 = p1.vidas;
    let vidas2 = p2.vidas;
    let msg = "";

    if (total1 > total2) {
      vidas2--;
      msg = "¡Gojo impacta con Vacío Infinito!";
    } else if (total2 > total1) {
      vidas1--;
      msg = "¡Sukuna usa Desmantelar!";
    } else {
      msg = "¡Choque de Energías! Empate.";
    }

    // Actualizamos estados
    setP1(prev => ({ ...prev, dado: roll1, total: total1, vidas: vidas1 }));
    setP2(prev => ({ ...prev, dado: roll2, total: total2, vidas: vidas2 }));
    
    if (vidas1 <= 0 || vidas2 <= 0) {
      setFase('gameover');
      setMensaje(vidas1 <= 0 ? "¡SUKUNA GANA EL DUELO!" : "¡GOJO ES EL MÁS FUERTE!");
    } else {
      setFase('resultado');
      setMensaje(msg);
      setTimeout(() => {
        setFase('esperando');
        setStatActual(null);
        setMensaje("");
      }, 2500);
    }
  };

  const handleReiniciar = () => {
    setP1(INITIAL_GAME.p1);
    setP2(INITIAL_GAME.p2);
    setFase('esperando');
    setStatActual(null);
    setMensaje("");
  };

  // --- RENDERIZADO ---
  return (
    <div className="app-container">
      <h1 style={{ fontFamily: 'Creepster', color: '#fff', fontSize: '3rem', margin: '0 0 20px 0' }}>
        JUJUTSU KAISEN BATTLE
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