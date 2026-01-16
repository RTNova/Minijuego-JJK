import React from 'react';
import PlayerLives from './PlayerLives';
import PlayerImage from './PlayerImage';
import PlayerScore from './PlayerScore';
import PlayerStats from './PlayerStats';

// Componente que muestra la tarjeta de un jugador durante el juego

const PlayerCard = ({ player, fase, statActiva, esGanador }) => {
  
  // LÓGICA: Si hay una estadística elegida (ej: 'fuerza'), buscamos cuánto tiene el personaje.
  // Si no hay ninguna (null), el valor es 0.
  const valorBase = statActiva ? player.stats[statActiva] : 0;

  return (
    <div className={`player-card ${esGanador ? 'winner' : ''}`}>
      
      <PlayerLives vidas={player.vidas} />
      
      <PlayerImage 
        img={player.img} 
        nombre={player.nombre} 
        esGanador={esGanador}
      />

      {/* AQUÍ ESTÁ EL CAMBIO: Le pasamos 'valorBase' al componente de puntuación */}
      <PlayerScore 
        dado={player.dado} 
        total={player.total} 
        valorBase={valorBase}     
        fase={fase} 
      />

      <PlayerStats 
        stats={player.stats} 
        statActiva={statActiva} 
      />
    </div>
  );
};

export default PlayerCard;