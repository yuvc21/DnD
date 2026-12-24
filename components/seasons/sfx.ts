let ctx: AudioContext | undefined;

export function sfx(kind: 'bounce' | 'swish' | 'heart') {
  if (localStorage.getItem('muted') === '1') return;
  ctx ??= new AudioContext();
  void ctx.resume();
  const t = ctx.currentTime;
  const tone = (from: number, to: number, at: number, len: number) => {
    const o = ctx!.createOscillator(), g = ctx!.createGain();
    o.frequency.setValueAtTime(from, t + at);
    o.frequency.exponentialRampToValueAtTime(to, t + at + len);
    g.gain.setValueAtTime(0.3, t + at);
    g.gain.exponentialRampToValueAtTime(0.001, t + at + len);
    o.connect(g).connect(ctx!.destination);
    o.start(t + at);
    o.stop(t + at + len);
  };
  if (kind === 'bounce') tone(180, 45, 0, 0.22);
  if (kind === 'heart') [523, 659, 988].forEach((f, i) => tone(f, f, i * 0.09, 0.25));
  if (kind === 'swish') {
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.35, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / d.length);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    src.buffer = buf;
    f.type = 'bandpass';
    f.frequency.value = 2500;
    src.connect(f).connect(ctx.destination);
    src.start();
  }
}
