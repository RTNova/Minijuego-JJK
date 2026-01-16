import React from 'react';

// Componente que muestra las vidas del jugador

const PlayerLives = ({ vidas }) => {
  return (
    <div className="lives-container">
      {[...Array(3)].map((_, i) => (
        <span key={i} className={i < vidas ? 'life-ok' : 'life-lost'}>
          ♥
        </span>
      ))}
    </div>
  );
};

export default PlayerLives;