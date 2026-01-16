import gojoImg from './img/gojoSatoru.webp';
import sukunaImg from './img/ryomenSukuna.webp';
import chosoImg from './img/chosoKamo.jpg'; 

export const PERSONAJES = [
  {
    id: 'gojo',
    nombre: "Satoru Gojo",
    img: gojoImg,
    stats: { fuerza: 70, tecnica: 95, energia: 90 },
    // AQUÍ ESTÁN LOS MENSAJES PERSONALIZADOS
    ataque: "lanza un Rojo",
    blackFlash: "¡Destello Negro! ¡Gojo se fortalece!",
    color: '#00ffff'
  },
  {
    id: 'sukuna',
    nombre: "Ryomen Sukuna",
    img: sukunaImg,
    stats: { fuerza: 95, tecnica: 80, energia: 85 },
    ataque: "usa Desmantelar",
    blackFlash: "¡Destello Negro! ¡Sukuna recupera salud!",
    color: '#ff0055'
  },
  {
    id: 'choso',
    nombre: "Choso Kamo",
    img: chosoImg,
    stats: { fuerza: 85, tecnica: 85, energia: 75 },
    ataque: "dispara Sangre Perforante",
    blackFlash: "¡Destello Negro! ¡La sangre de Choso fluctúa!",
    color: '#8b0000'
  }
];