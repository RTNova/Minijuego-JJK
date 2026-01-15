import React from 'react';
// Importamos las piezas pequeñas
import PlayerLives from './PlayerLives';
import PlayerImage from './PlayerImage';
import PlayerScore from './PlayerScore';
import PlayerStats from './PlayerStats';

const PlayerCard = ({ player, fase, statActiva, esGanador }) => {
  return (
    // 'winner' es una clase que definimos en el CSS para iluminar al ganador
    <div className={`player-card ${esGanador ? 'winner' : ''}`}>
      
      <PlayerLives vidas={player.vidas} />
      
      <PlayerImage 
        img={player.img} 
        nombre={player.nombre} 
        esGanador={esGanador}
      />

      <PlayerScore 
        dado={player.dado} 
        total={player.total} 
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