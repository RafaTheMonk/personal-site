/**
 * Som de página virando, sintetizado na hora com a Web Audio API: ruído
 * filtrado que desce de agudo para grave (o "fffff" do papel) e um toque
 * curto no fim (a folha assentando). Sem arquivo de áudio.
 */
let context: AudioContext | null = null;

function noiseBuffer(ctx: AudioContext, seconds: number, shape: (t: number) => number): AudioBuffer {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / data.length;
    // a variação aleatória de volume dá a textura áspera do papel
    data[i] = (Math.random() * 2 - 1) * shape(t) * (0.55 + 0.45 * Math.random());
  }
  return buffer;
}

export function playPageTurn(): void {
  try {
    context ??= new AudioContext();
    const ctx = context;
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;

    // folha passando
    const swipe = ctx.createBufferSource();
    swipe.buffer = noiseBuffer(ctx, 0.42, (t) => Math.pow(Math.sin(Math.PI * t), 1.6));
    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = 350;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.9;
    band.frequency.setValueAtTime(3200, now);
    band.frequency.exponentialRampToValueAtTime(800, now + 0.42);
    const swipeGain = ctx.createGain();
    swipeGain.gain.value = 0.55;
    swipe.connect(highpass).connect(band).connect(swipeGain).connect(ctx.destination);
    swipe.start(now);

    // folha assentando
    const tap = ctx.createBufferSource();
    tap.buffer = noiseBuffer(ctx, 0.06, (t) => 1 - t);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 900;
    const tapGain = ctx.createGain();
    tapGain.gain.value = 0.5;
    tap.connect(lowpass).connect(tapGain).connect(ctx.destination);
    tap.start(now + 0.38);
  } catch {
    // navegador sem Web Audio: a página vira em silêncio
  }
}
