// src/components/Juego.jsx
import React, { useState } from 'react';
// (No importamos App.css aquí porque ya se carga en el index)
import PlayerCard from './PlayerCard';
import TableroCentral from './TableroCentral';
import Controles from './Controles';
import blackFlashSound from '../sounds/blackflash.mp3';

// Recibimos los personajes elegidos y la función para volver al menú
const Juego = ({ luchador1, luchador2, onVolverMenu }) => {
  
  // CONFIGURACIÓN INICIAL BASADA EN LA SELECCIÓN
  const [p1, setP1] = useState({
    ...luchador1, // Copiamos nombre, img, stats
    vidas: 3,
    dado: 0,
    total: 0
  });

  const [p2, setP2] = useState({
    ...luchador2,
    vidas: 3,
    dado: 0,
    total: 0
  });

  const [fase, setFase] = useState('esperando');
  const [statActual, setStatActual] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // FUNCIONES DE JUEGO
  
  const handlePelea = () => {
      const atributos = ['fuerza', 'tecnica', 'energia'];
      const seleccion = atributos[Math.floor(Math.random() * atributos.length)];
      setStatActual(seleccion);
      setFase('listo');
      setMensaje("¡Listos para lanzar dados!");
      setP1(prev => ({ ...prev, dado: 0, total: 0 }));
      setP2(prev => ({ ...prev, dado: 0, total: 0 }));
  };

  const handleResolucion = () => {
    
    const roll1 = Math.floor(Math.random() * 100) + 1; // Dado del pj1
    const roll2 = Math.floor(Math.random() * 100) + 1; // Dado del pj2
    const total1 = p1.stats[statActual] + roll1; // Total pj1
    const total2 = p2.stats[statActual] + roll2; // Total pj2
    
    // Para simular, solo actualizo estados básicos aquí:
    setP1(prev => ({ ...prev, dado: roll1, total: total1 }));
    setP2(prev => ({ ...prev, dado: roll2, total: total2 }));
    setFase('resultado');
    setTimeout(() => { setFase('esperando'); setStatActual(null); }, 2500);
  };


  const handleReiniciar = () => {
    // Reiniciamos usando los props originales
    setP1({ ...luchador1, vidas: 3, dado: 0, total: 0 });
    setP2({ ...luchador2, vidas: 3, dado: 0, total: 0 });
    setFase('esperando');
    setStatActual(null);
    setMensaje("");
  };

  return (
    <div className="game-board-container" style={{width: '100%', display:'flex', flexDirection:'column', alignItems:'center'}}>
      {/* Botón para salir */}
      <button 
        onClick={onVolverMenu}
        style={{position: 'absolute', top: 20, left: 20, padding: '10px', fontSize: '1rem', background: '#333'}}
      >
        Menú
      </button>

      <div className="game-board">
        <PlayerCard player={p1} fase={fase} statActiva={statActual} esGanador={fase === 'gameover' && p1.vidas > 0} />
        <TableroCentral statActual={statActual} mensaje={mensaje} />
        <PlayerCard player={p2} fase={fase} statActiva={statActual} esGanador={fase === 'gameover' && p2.vidas > 0} />
      </div>

      <Controles fase={fase} onPelear={handlePelea} onResolver={handleResolucion} onReiniciar={handleReiniciar} />
    </div>
  );
};

export default Juego;