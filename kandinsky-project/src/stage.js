import { bus } from './shared/bus.js';

const cercleVP = document.getElementById('cercle-jaune-vp');

bus.onmessage = ({ data }) => {
  if (data.type === 'UPDATE_SHAPE') {
    cercleVP.style.left = `${data.x}px`;
    cercleVP.style.top = `${data.y}px`;
    cercleVP.style.width = `${data.taille}px`;
    cercleVP.style.height = `${data.taille}px`;
  }
};