let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playSoftNote(ctx: AudioContext, freq: number, startOffsetSec: number, durationSec: number): void {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.12, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/**
 * Toca um acorde curto e suave ao acertar uma resposta.
 */
export function playSuccessChime(enabled: boolean, celebratory = false): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    playSoftNote(ctx, 523.25, 0, 0.19); // Dó5
    playSoftNote(ctx, 659.25, 0.07, 0.22); // Mi5
    if (celebratory) {
      playSoftNote(ctx, 783.99, 0.14, 0.25); // Sol5
    }
  } catch {
    // Ignora silenciosamente em ambientes sem suporte a Web Audio
  }
}
