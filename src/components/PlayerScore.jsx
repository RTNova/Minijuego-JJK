import React from 'react';

const PlayerScore = ({ dado, total, fase }) => {
  return (
    <div className="score-display">
      {fase === 'resultado' || fase === 'gameover' ? (
        <>
          <span>🎲 {dado}</span> | <span style={{ color: 'yellow' }}>Tot: {total}</span>
        </>
      ) : (
        <span>---</span>
      )}
    </div>
  );
};

export default PlayerScore;