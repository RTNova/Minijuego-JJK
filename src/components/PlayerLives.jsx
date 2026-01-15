import React from 'react';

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