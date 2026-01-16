import React, { useState } from 'react';
import PlayerCard from './PlayerCard';
import TableroCentral from './TableroCentral';
import Controles from './Controles';
import blackFlashSound from '../sounds/blackflash.mp3';

// Recibimos los personajes elegidos y la función para volver al menú

const Juego = ({ luchador1, luchador2, onVolverMenu }) => {
  
  // Cargamos los luchadores y añadimos las vidas y dados
  const [p1, setP1] = useState({ ...luchador1, vidas: 3, dado: 0, total: 0 });
  const [p2, setP2] = useState({ ...luchador2, vidas: 3, dado: 0, total: 0 });
  
  const [fase, setFase] = useState('esperando');
  const [statActual, setStatActual] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // 1. ELEGIR STAT AL AZAR
  const handlePelea = () => {
    const atributos = ['fuerza', 'tecnica', 'energia'];
    setStatActual(atributos[Math.floor(Math.random() * 3)]);
    setFase('listo');
    setMensaje("¡TIRAR DADOS!");
    
    // Reseteamos dados visuales
    setP1(prev => ({ ...prev, dado: 0, total: 0 }));
    setP2(prev => ({ ...prev, dado: 0, total: 0 }));
  };

  // 2. CALCULAR RESULTADO
  const handleResolucion = () => {
    // Tirada de dados (1-100)
    const d1 = Math.floor(Math.random() * 100) + 1;
    const d2 = Math.floor(Math.random() * 100) + 1;

    // Suma total (Stat + Dado)
    const t1 = p1.stats[statActual] + d1;
    const t2 = p2.stats[statActual] + d2;

    // Copias de vidas para modificarlas
    let vidas1 = p1.vidas;
    let vidas2 = p2.vidas;
    let textoResultado = "";

    // ¿Es Black Flash? (Diferencia > 60)
    const esBlackFlash = Math.abs(t1 - t2) > 60;

    if (esBlackFlash) {
      const audio = new Audio(blackFlashSound);
      
      // 40% de volumen
      audio.volume = 0.4; 
      audio.play().catch(() => {});
    }

    // --- LÓGICA DE GANADOR ---
    if (t1 > t2) {
      // GANA JUGADOR 1
      vidas2--; 
      if (esBlackFlash) {
        textoResultado = p1.blackFlash;
        if (vidas1 < 3) vidas1++;
      } else {
        textoResultado = `${p1.nombre} ${p1.ataque}`; // Ej: GOJO lanza un Rojo
      }
    } else if (t2 > t1) {
      // GANA JUGADOR 2
      vidas1--;
      if (esBlackFlash) {
        textoResultado = p2.blackFlash;
        if (vidas2 < 3) vidas2++;
      } else {
        textoResultado = `${p2.nombre} ${p2.ataque}`; // Ej: SUKUNA usa Desmantelar
      }
    } else {
      textoResultado = "¡Choque de dominios! Empate.";
    }

    // Guardamos los cambios
    setP1(prev => ({ ...prev, dado: d1, total: t1, vidas: vidas1 }));
    setP2(prev => ({ ...prev, dado: d2, total: t2, vidas: vidas2 }));

    // Comprobamos si terminó el juego
    if (vidas1 <= 0 || vidas2 <= 0) {
      setFase('gameover');
      setMensaje(vidas1 <= 0 ? `¡Victoria de ${p2.nombre}!` : `¡Victoria de ${p1.nombre}!`);
    } else {
      setFase('resultado');
      setMensaje(textoResultado);
      
      // Reinicio automático para la siguiente ronda
      setTimeout(() => {
        setFase('esperando');
        setStatActual(null);
        setMensaje("");
      }, esBlackFlash ? 3500 : 2500); // Más tiempo si es Black Flash
    }
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      <button onClick={onVolverMenu} style={{ position: 'absolute', top: 20, left: 20, padding: '10px', background: '#333' }}>
        MENÚ
      </button>

      <div className="game-board">
        <PlayerCard player={p1} fase={fase} statActiva={statActual} esGanador={fase === 'gameover' && p1.vidas > 0} />
        <TableroCentral statActual={statActual} mensaje={mensaje} />
        <PlayerCard player={p2} fase={fase} statActiva={statActual} esGanador={fase === 'gameover' && p2.vidas > 0} />
      </div>

      <Controles fase={fase} onPelear={handlePelea} onResolver={handleResolucion} onReiniciar={() => {
        // Reinicio simple recargando las vidas originales
        setP1({ ...luchador1, vidas: 3, dado: 0, total: 0 });
        setP2({ ...luchador2, vidas: 3, dado: 0, total: 0 });
        setFase('esperando');
        setStatActual(null);
        setMensaje("");
      }} />
    </div>
  );
};

export default Juego;