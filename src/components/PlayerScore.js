import React from 'react';

// Componente que muestra la puntuación del jugador durante el juego
// Ahora recibimos "valorBase" también
const PlayerScore = ({ dado, total, valorBase, fase }) => {
  return (
    <div className="score-display">
      {/* Solo mostramos esto si ya se han tirado los dados (fase resultado o gameover) */}
      {(fase === 'resultado' || fase === 'gameover') ? (
        <div style={{ fontSize: '0.9rem' }}>
          {/* Mostramos la fórmula: Base + Dado = Total */}
          <span style={{ color: '#d1c4e9' }}>Base {valorBase}</span>
          {' + '}
          <span style={{ color: '#fff' }}>🎲 {dado}</span>
          {' = '}
          <span style={{ color: 'yellow', fontSize: '1.4rem' }}>{total}</span>
        </div>
      ) : (
        // Si estamos esperando, mostramos guiones
        <span>---</span>
      )}
    </div>
  );
};

export default PlayerScore;