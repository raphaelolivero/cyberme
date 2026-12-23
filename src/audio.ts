let context: AudioContext | null = null;
let enabled = false;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!context) {
    const AudioContextClass = window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function blip(
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.035,
): void {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx) return;

  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

export function setAudioEnabled(value: boolean): void {
  enabled = value;
}

export function sfxClick(): void {
  blip(620, 0, 0.05, 'square', 0.018);
}

export function sfxSuccess(): void {
  blip(523.25, 0, 0.14, 'triangle', 0.04);
  blip(659.25, 0.08, 0.14, 'triangle', 0.04);
  blip(783.99, 0.16, 0.16, 'triangle', 0.04);
  blip(1046.5, 0.25, 0.28, 'sine', 0.045);
}

export function sfxError(): void {
  blip(155.56, 0, 0.1, 'sawtooth', 0.022);
  blip(116.54, 0.09, 0.14, 'sawtooth', 0.022);
}

export function sfxUnlock(): void {
  blip(196, 0, 0.22, 'sine', 0.045);
  blip(392, 0.06, 0.26, 'triangle', 0.035);
}
