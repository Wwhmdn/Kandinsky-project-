import { bus } from './shared/bus.js';

const cercle = document.getElementById('cercle-jaune');
let isDragging = false;
let decalageX = 0;
let decalageY = 0;

// 1. Le doigt touche la forme
cercle.addEventListener('pointerdown', (e) => {
  isDragging = true;
  
  // On verrouille ce doigt sur le cercle
  cercle.setPointerCapture(e.pointerId);

  // On calcule l'écart entre le coin de la forme et l'endroit exact où le doigt a touché
  decalageX = e.clientX - cercle.offsetLeft;
  decalageY = e.clientY - cercle.offsetTop;
});

// 2. Le doigt glisse
cercle.addEventListener('pointermove', (e) => {
  if (!isDragging) return;

  const nouveauX = e.clientX - decalageX;
  const nouveauY = e.clientY - decalageY;

  // On déplace la forme sur l'écran tactile
  cercle.style.left = `${nouveauX}px`;
  cercle.style.top = `${nouveauY}px`;

  // On envoie les coordonnées en temps réel au vidéoprojecteur
  bus.postMessage({
    type: 'MOVE_SHAPE',
    id: 'cercle-jaune',
    x: nouveauX,
    y: nouveauY
  });
});

// 3. Le doigt se lève (ou geste annulé)
cercle.addEventListener('pointerup', (e) => {
  isDragging = false;
  cercle.releasePointerCapture(e.pointerId);
});

cercle.addEventListener('pointercancel', () => {
  isDragging = false;
});