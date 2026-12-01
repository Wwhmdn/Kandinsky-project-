import { bus } from './shared/bus.js';

function showLayer(layerName) {
  console.log('Affichage du calque :', layerName);
  // Ton code pour afficher la forme ou jouer la note sur la projection
}

bus.onmessage = ({ data }) => {
  if (data.type === 'reveal') showLayer(data.layer);
};