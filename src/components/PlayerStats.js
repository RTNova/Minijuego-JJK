import React from 'react';

// Componente que muestra las estadísticas del jugador durante el juego

const PlayerStats = ({ stats, statActiva }) => {
  return (
    <div className="stats-container">
      {Object.entries(stats).map(([key, value]) => (
        <div
          key={key}
          className="stat-row"
          style={{
            color: key === statActiva ? '#ffeb3b' : 'inherit',
            fontWeight: key === statActiva ? 'bold' : 'normal'
          }}
        >
          <span>{key.toUpperCase()}:</span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
};

export default PlayerStats;