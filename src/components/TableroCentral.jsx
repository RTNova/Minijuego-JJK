import React from 'react';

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