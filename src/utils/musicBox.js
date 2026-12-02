// Gentle Web Audio API music-box loop so there are zero broken external audio links
let audioCtx = null;
let loopTimer = null;
let isPlayingState = false;

// Romantic gentle arpeggio in F major / D minor warmth
const MELODY_FREQS = [
  349.23, 440.0, 523.25, 659.25, 587.33, 523.25,
  392.0, 493.88, 587.33, 698.46, 659.25, 587.33,
  329.63, 440.0, 523.25, 659.25, 587.33, 440.0,
  293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
];

function playSoftNote(ctx, freq) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 1.7);
}

export function toggleRomanticMusic() {
  if (isPlayingState) {
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    isPlayingState = false;
    return false;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  let step = 0;
  playSoftNote(audioCtx, MELODY_FREQS[step % MELODY_FREQS.length]);
  step += 1;

  loopTimer = setInterval(() => {
    if (!audioCtx || !isPlayingState) return;
    playSoftNote(audioCtx, MELODY_FREQS[step % MELODY_FREQS.length]);
    step += 1;
  }, 620);

  isPlayingState = true;
  return true;
}

export function stopRomanticMusic() {
  if (loopTimer) {
    clearInterval(loopTimer);
    loopTimer = null;
  }
  isPlayingState = false;
}
