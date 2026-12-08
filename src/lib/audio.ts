"use client";

/**
 * Plays a gentle, refined acoustic chime + warm wooden opening shimmer
 * using Web Audio API on user tap (respects reduced motion / disabled audio).
 */
export function playIntroChime(): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Soft wooden door resonance (filtered low warm pulse)
    const woodOsc = ctx.createOscillator();
    const woodGain = ctx.createGain();
    const woodFilter = ctx.createBiquadFilter();
    woodOsc.type = "triangle";
    woodOsc.frequency.setValueAtTime(110, now);
    woodOsc.frequency.exponentialRampToValueAtTime(72, now + 0.65);
    woodFilter.type = "lowpass";
    woodFilter.frequency.setValueAtTime(260, now);
    woodGain.gain.setValueAtTime(0.001, now);
    woodGain.gain.linearRampToValueAtTime(0.08, now + 0.08);
    woodGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    woodOsc.connect(woodFilter);
    woodFilter.connect(woodGain);
    woodGain.connect(ctx.destination);
    woodOsc.start(now);
    woodOsc.stop(now + 0.8);

    // Three delicate antique-gold bell harmonics (D5, F#5/F5, A5)
    const chimeNotes = [
      { freq: 587.33, delay: 0.12, peak: 0.055, dur: 1.8 },
      { freq: 880.0, delay: 0.28, peak: 0.045, dur: 2.0 },
      { freq: 1174.66, delay: 0.46, peak: 0.032, dur: 2.2 },
    ];

    for (const note of chimeNotes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.freq, now + note.delay);
      gain.gain.setValueAtTime(0.0001, now + note.delay);
      gain.gain.linearRampToValueAtTime(note.peak, now + note.delay + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.delay + note.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.delay);
      osc.stop(now + note.delay + note.dur + 0.05);
    }

    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 3000);
  } catch {
    // Ignore audio context restrictions silently
  }
}

export function fadeAudioVolume(
  audio: HTMLAudioElement,
  targetVolume: number,
  durationMs = 700,
  onComplete?: () => void
): () => void {
  const startVolume = audio.volume;
  const startTime = performance.now();
  let rafId = 0;

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / durationMs);
    const eased = 1 - Math.pow(1 - progress, 3);
    audio.volume = Math.max(
      0,
      Math.min(1, startVolume + (targetVolume - startVolume) * eased)
    );
    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      onComplete?.();
    }
  };

  rafId = requestAnimationFrame(step);
  return () => cancelAnimationFrame(rafId);
}
