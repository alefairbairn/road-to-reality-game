let context: AudioContext | null = null;

export function playChime(): void {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    if (!context) context = new AudioCtx();
    void context.resume();
    const now = context.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, index) => {
      const osc = context!.createOscillator();
      const gain = context!.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = now + index * 0.07;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.07, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      osc.connect(gain);
      gain.connect(context!.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  } catch {
    // El sonido es un extra. Si el navegador lo bloquea, la estación igual se completa.
  }
}
