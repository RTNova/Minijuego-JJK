import React from 'react';

// Componente del menú de inicio

const MenuInicio = ({ onEmpezar }) => {
  return (
    <div style={{ textAlign: 'center', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ fontFamily: 'Satoru Kaisen, sans-serif', fontSize: '5rem', color: '#fff', textShadow: '0 0 20px #8800ff', margin: 0 }}>
        JUJUTSU RNG BATTLE
      </h1>
      <h2 style={{ color: '#ccc', marginBottom: '40px' }}>¡Combate por ver quién es el mejor hechicero de todos!</h2>
      
      <button 
        className="btn-fight" 
        style={{ fontSize: '2rem', padding: '15px 40px' }} 
        onClick={onEmpezar}
      >
        ELEGIR HECHICEROS
      </button>
    </div>
  );
};

export default MenuInicio;