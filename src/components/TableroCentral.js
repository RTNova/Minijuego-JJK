import React from 'react';

// Componente que muestra el tablero central durante el juego

const TableroCentral = ({ statActual, mensaje }) => {
  return (
    <div className="center-panel">
      <div className="battle-text">
        {statActual ? "BATALLA DE:" : "ESPERANDO..."}
      </div>
      
      {statActual && (
        <div className="stat-highlight">
          {statActual}
        </div>
      )}

      <div className="vs-logo">VS</div>
      
      <div style={{ color: '#ff0055', minHeight: '30px', fontWeight: 'bold' }}>
        {mensaje}
      </div>
    </div>
  );
};

export default TableroCentral;