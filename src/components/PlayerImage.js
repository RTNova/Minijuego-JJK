import React from 'react';

// Componente que muestra la imagen y el nombre del jugador

const PlayerImage = ({ img, nombre, esGanador }) => {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {esGanador && (
        <div style={{
          position: 'absolute', top: 0, width: '100%', 
          background: 'rgba(0, 255, 0, 0.8)', textAlign: 'center', 
          zIndex: 2, fontWeight: 'bold', color: 'black'
        }}>
          GANADOR
        </div>
      )}
      <img src={img} alt={nombre} className="char-image" />
      
      {/* AQUÍ EL CAMBIO: Añadimos className="player-name" */}
      <div className="player-name">
        {nombre}
      </div>
    </div>
  );
};

export default PlayerImage;