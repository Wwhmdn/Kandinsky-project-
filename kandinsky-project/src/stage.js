import { bus } from './shared/bus.js';

const cercleVP = document.getElementById('cercle-jaune-vp');

bus.onmessage = ({ data }) => {
  if (data.type === 'MOVE_SHAPE') {
    cercleVP.style.left = `${data.x}px`;
    cercleVP.style.top = `${data.y}px`;
  }
};