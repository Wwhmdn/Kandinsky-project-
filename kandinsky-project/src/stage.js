import { bus } from './shared/bus.js';
import { activerAudio, jouerNote } from './notes.js';

const cercleVP = document.getElementById('cercle-jaune-vp');
const btnAudio = document.getElementById('btn-audio');

// Déverrouille le son quand tu installes le VP
btnAudio.addEventListener('click', async () => {
  await activerAudio();
  btnAudio.style.display = 'none'; // Cache le bouton une fois activé
});

bus.onmessage = ({ data }) => {
  if (data.type === 'UPDATE_SHAPE') {
    cercleVP.style.left = `${data.x}px`;
    cercleVP.style.top = `${data.y}px`;
    cercleVP.style.width = `${data.taille}px`;
    cercleVP.style.height = `${data.taille}px`;
  }

  // À COMPLÉTER : Quand le message reçu est 'PLAY_NOTE'
  if (data.type === 'PLAY_NOTE') {
    // Appelle jouerNote(...) avec data.touche et data.estAigu
    // Tu peux aussi loguer la note jouée dans la console pour vérifier !
    const noteJouee = jouerNote(data.touche, data.estAigu);
    console.log(`Note jouée : ${noteJouee}`);
  }
};