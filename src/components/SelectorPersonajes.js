import React, { useState } from 'react';
import { PERSONAJES } from '../personajesData';

// Componente para seleccionar personajes antes de iniciar el juego

const SelectorPersonajes = ({ onConfirmar }) => {
  const [p1, setP1] = useState(PERSONAJES[0]); // Por defecto Gojo
  const [p2, setP2] = useState(PERSONAJES[1]); // Por defecto Sukuna

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '1000px', zIndex: 10 }}>
      <h2 style={{ fontFamily: 'Satoru Kaisen', color: 'white', fontSize: '3rem', margin: '20px 0' }}>PREPARAR DUELO</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', width: '100%', gap: '20px' }}>
        
        {/* --- SELECCIÓN JUGADOR 1 --- */}
        <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '10px' }}>
          <h3 style={{ color: '#00ffff', fontSize: '1.5rem' }}>JUGADOR 1</h3>
          <img src={p1.img} alt="P1" style={{ width: '150px', height: '150px', objectFit: 'cover', border: `4px solid ${p1.color}`, borderRadius: '10px' }} />
          <h4 style={{fontFamily: 'Satoru Kaisen'}}>{p1.nombre}</h4>
          
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
            {PERSONAJES.map((char) => (
              <img 
                key={char.id} 
                src={char.img} 
                onClick={() => setP1(char)}
                style={{ 
                  width: '50px', height: '50px', objectFit: 'cover', cursor: 'pointer',
                  border: p1.id === char.id ? '3px solid white' : '1px solid gray',
                  opacity: p1.id === char.id ? 1 : 0.5
                }} 
              />
            ))}
          </div>
        </div>

        {/* VS */}
        <div style={{ alignSelf: 'center', fontFamily: 'Satoru Kaisen', fontSize: '4rem', color: '#ff0000' }}>VS</div>

        {/* --- SELECCIÓN JUGADOR 2 --- */}
        <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '10px' }}>
          <h3 style={{ color: '#ff0055', fontSize: '1.5rem' }}>JUGADOR 2</h3>
          <img src={p2.img} alt="P2" style={{ width: '150px', height: '150px', objectFit: 'cover', border: `4px solid ${p2.color}`, borderRadius: '10px' }} />
          <h4 style={{fontFamily: 'Satoru Kaisen'}}>{p2.nombre}</h4>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
            {PERSONAJES.map((char) => (
              <img 
                key={char.id} 
                src={char.img} 
                onClick={() => setP2(char)}
                style={{ 
                  width: '50px', height: '50px', objectFit: 'cover', cursor: 'pointer',
                  border: p2.id === char.id ? '3px solid white' : '1px solid gray',
                  opacity: p2.id === char.id ? 1 : 0.5
                }} 
              />
            ))}
          </div>
        </div>
      </div>

      <button 
        className="btn-fight" 
        style={{ marginTop: '30px', fontSize: '1.5rem' }}
        onClick={() => onConfirmar(p1, p2)}
      >
        ¡INICIAR COMBATE!
      </button>
    </div>
  );
};

export default SelectorPersonajes;