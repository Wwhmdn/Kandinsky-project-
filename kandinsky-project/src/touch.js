import { bus } from './shared/bus.js';

const cercle = document.getElementById('cercle-jaune');
let isDragging = false;
let decalageX = 0;
let decalageY = 0;
let taille = 100; // Taille de départ en pixels
let distanceDepart = 0;
const doigts = new Map();

// Fonction qui applique tout et envoie au VP
function envoyerAuVP() {
  bus.postMessage({
    type: 'UPDATE_SHAPE',
    x: cercle.offsetLeft,
    y: cercle.offsetTop,
    taille: taille
  });
}

// 1. Déplacement + détection des doigts
cercle.addEventListener('pointerdown', (e) => {
  cercle.setPointerCapture(e.pointerId);
  doigts.set(e.pointerId, e);

  if (doigts.size === 1) {
    isDragging = true;
    decalageX = e.clientX - cercle.offsetLeft;
    decalageY = e.clientY - cercle.offsetTop;
  } else if (doigts.size === 2) {
    isDragging = false;
    const [d1, d2] = Array.from(doigts.values());
    distanceDepart = Math.hypot(d2.clientX - d1.clientX, d2.clientY - d1.clientY);
  }
});

cercle.addEventListener('pointermove', (e) => {
  if (!doigts.has(e.pointerId)) return;
  doigts.set(e.pointerId, e);

  // Déplacement (1 doigt)
  if (doigts.size === 1 && isDragging) {
    cercle.style.left = `${e.clientX - decalageX}px`;
    cercle.style.top = `${e.clientY - decalageY}px`;
    envoyerAuVP();
  }

  // Zoom / Dézoom tactile (2 doigts)
  if (doigts.size === 2) {
    const [d1, d2] = Array.from(doigts.values());
    const nouvelleDistance = Math.hypot(d2.clientX - d1.clientX, d2.clientY - d1.clientY);
    
    taille += (nouvelleDistance - distanceDepart) * 0.5;
    taille = Math.max(30, Math.min(400, taille)); // Limite entre 30px et 400px
    distanceDepart = nouvelleDistance;

    cercle.style.width = `${taille}px`;
    cercle.style.height = `${taille}px`;
    envoyerAuVP();
  }
});

cercle.addEventListener('pointerup', (e) => {
  doigts.delete(e.pointerId);
  isDragging = false;
});

// Zoom / Dézoom à la molette (pratique pour tester sur PC)
cercle.addEventListener('wheel', (e) => {
  e.preventDefault();
  taille += e.deltaY < 0 ? 15 : -15;
  taille = Math.max(30, Math.min(400, taille));

  cercle.style.width = `${taille}px`;
  cercle.style.height = `${taille}px`;
  envoyerAuVP();
}, { passive: false });

const touches = document.querySelectorAll('#grid button');

touches.forEach((bouton) => {
  bouton.addEventListener('pointerdown', (e) => {
    // 1. Récupère les dimensions et la position du bouton touché
    const rect = bouton.getBoundingClientRect();

    // 2. Calcule où le doigt a tapé verticalement (0 = tout en haut, 1 = tout en bas)
    const ratioY = (e.clientY - rect.top) / rect.height;

    // À COMPLÉTER : Détermine si le toucher est dans la moitié haute (aigu) ou basse (grave)
    const estAigu = ratioY < 0.5; // true si haut, false si bas
    if (!estAigu) {
      console.log(`Touche ${bouton.id} touchée dans la moitié basse (grave)`);
    }
    else {
      console.log(`Touche ${bouton.id} touchée dans la moitié haute (aigu)`);
    }


    // 3. Envoie l'info au vidéoprojecteur via ton bus 'museum'
    bus.postMessage({
      type: 'PLAY_NOTE',
      touche: bouton.id, // 'do', 're', 'mi'...
      estAigu: estAigu
    });
  });
});