import React from 'react';

// Componente de controles para el juego

const Controles = ({ fase, onPelear, onResolver, onReiniciar }) => {
  return (
    <div className="controls">
      {fase === 'gameover' ? (
        <button className="btn-reset" onClick={onReiniciar}>
          REINICIAR EXPANSIÓN
        </button>
      ) : (
        <>
          <button 
            className="btn-fight" 
            onClick={onPelear}
            disabled={fase !== 'esperando'}
          >
            PELEA
          </button>
          <button 
            className="btn-resolve" 
            onClick={onResolver}
            disabled={fase !== 'listo'}
          >
            RESOLUCIÓN
          </button>
        </>
      )}
    </div>
  );
};

export default Controles;