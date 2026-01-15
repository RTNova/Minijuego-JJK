import React from 'react';

const PlayerImage = ({ img, nombre, esGanador }) => {
  return (
    <div style={{ position: 'relative' }}>
      {esGanador && (
        <div style={{
          position: 'absolute', top: 0, width: '100%', 
          background: 'green', textAlign: 'center', zIndex: 2 
        }}>
          GANADOR
        </div>
      )}
      <img src={img} alt={nombre} className="char-image" />
      <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
        {nombre}
      </div>
    </div>
  );
};

export default PlayerImage;