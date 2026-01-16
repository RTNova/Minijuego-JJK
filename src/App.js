import React, { useState } from 'react';
import './App.css';

// Importamos las nuevas pantallas
import MenuInicio from './components/MenuInicio';
import SelectorPersonajes from './components/SelectorPersonajes';
import Juego from './components/Juego';

function App() {
  // Estado de navegación: 'menu' | 'selector' | 'juego'
  const [vista, setVista] = useState('menu');
  
  // Estado para guardar los personajes elegidos
  const [seleccionP1, setSeleccionP1] = useState(null);
  const [seleccionP2, setSeleccionP2] = useState(null);

  // --- NAVEGACIÓN ---
  const irAlSelector = () => setVista('selector');
  const irAlMenu = () => {
    setVista('menu');
    setSeleccionP1(null);
    setSeleccionP2(null);
  };

  const iniciarJuego = (p1, p2) => {
    setSeleccionP1(p1);
    setSeleccionP2(p2);
    setVista('juego');
  };

  return (
    <div className="app-container">
      
      {/* PANTALLA 1: MENÚ */}
      {vista === 'menu' && (
        <MenuInicio onEmpezar={irAlSelector} />
      )}

      {/* PANTALLA 2: SELECTOR */}
      {vista === 'selector' && (
        <SelectorPersonajes onConfirmar={iniciarJuego} />
      )}

      {/* PANTALLA 3: JUEGO */}
      {vista === 'juego' && seleccionP1 && seleccionP2 && (
        <Juego 
          luchador1={seleccionP1} 
          luchador2={seleccionP2} 
          onVolverMenu={irAlMenu} 
        />
      )}

    </div>
  );
}

export default App;