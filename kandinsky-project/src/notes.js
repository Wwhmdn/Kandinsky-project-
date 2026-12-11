import * as Tone from 'tone';

const synth = new Tone.Synth().toDestination();

// Correspondance entre l'ID HTML de tes boutons et la note de base
const NOTES_BASE = {
  do: 'C',
  re: 'D',
  mi: 'E',
  fa: 'F',
  sol: 'G',
  la: 'A',
  si: 'B',
  do2: 'C' // Le deuxième Do est déjà une octave au-dessus !
};

// TODO 1 : Débloque l'audio au premier clic sur le vidéoprojecteur
export async function activerAudio() {
  await Tone.start();
}

// TODO 2 : Calcule la note finale (ex: "C5" ou "C3") et la joue
export function jouerNote(idTouche, estAigu) {
  const lettre = NOTES_BASE[idTouche];
  if (!lettre) return;

  // Si c'est do2, on décale d'une octave vers le haut pour qu'il soit plus aigu que le premier do
  let octave;
  if (idTouche === 'do2') {
    octave = estAigu ? '6' : '4';
  } else {
    octave = estAigu ? '5' : '3';
  }

  const noteComplete = lettre + octave; // ex: "G5" ou "G3"
  
  // À COMPLÉTER : appelle la méthode de Tone.js sur `synth` pour jouer `noteComplete` sur une durée de '8n'
  // synth.???(???, ???);
 synth.triggerAttackRelease(noteComplete, '8n');
  return noteComplete;
}