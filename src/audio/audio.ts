// @ts-nocheck
// Valle Sereno — música chiptune y efectos sintetizados
export const AUD: any = (() => {
  let ac = null, master, mus, lead, sfxBus, amb, noiseBuf;
  let song = null, songName = '', want = '', step = 0, nextT = 0, timer = null, night = false;
  let rainSrc = null, rainGain = null, birdT = 3, cricketT = 2;
  const vol = { m: .55, s: .8 };
  try { Object.assign(vol, JSON.parse(localStorage.getItem('valle-sereno-opts') || '{}')); } catch (e) { }

  const NI = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  const midi = n => { const m = n.match(/^([A-G]#?)(\d)$/); return NI[m[1]] + (+m[2] + 1) * 12; };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = { C: [0, 'maj'], Am: [9, 'min'], F: [5, 'maj'], G: [7, 'maj'], Dm: [2, 'min'], Em: [4, 'min'], D: [2, 'maj'], E: [4, 'maj'], Bb: [10, 'maj'], Gm: [7, 'min'] };

  const SONGS = {
    primavera: { bpm: 112, wave: 'square', drums: 1, ch: 'C Am F G C Am Dm G',
      lead: 'G4 - E4 G4 C5 - B4 A4 A4 - E4 A4 C5 - B4 A4 A4 - F4 A4 C5 - D5 C5 B4 - G4 A4 B4 - . . C5 - E5 - D5 C5 B4 C5 A4 - C5 - B4 A4 G4 A4 F4 - A4 - D5 - C5 B4 G4 - - - . . . .' },
    verano: { bpm: 128, wave: 'square', drums: 1, ch: 'G Em C D G Em Am D',
      lead: 'D5 - B4 D5 G5 - F#5 E5 E5 - B4 E5 G5 - F#5 E5 E5 - C5 E5 G5 - A5 G5 F#5 - - E5 D5 - . . B4 D5 G5 - B5 - A5 G5 G5 - E5 - D5 B4 D5 E5 C5 - E5 - A5 - G5 F#5 D5 - - - . . . .' },
    otono: { bpm: 96, wave: 'triangle', drums: 0, ch: 'Am F C G Am F G E',
      lead: 'A4 - C5 - E5 - D5 C5 C5 - A4 - F4 - G4 A4 G4 - E4 - G4 - C5 B4 B4 - - - D5 - . . E5 - D5 C5 B4 - A4 - F4 - A4 - C5 - B4 A4 G4 - B4 - D5 - C5 B4 G#4 - - - . . . .' },
    invierno: { bpm: 84, wave: 'sine', drums: 0, ch: 'F Dm Bb C F Dm Gm C',
      lead: 'A4 - - C5 F5 - E5 - D5 - - A4 F4 - . . D5 - - F5 A#4 - C5 - C5 - - - G4 - . . F4 A4 C5 - A4 C5 F5 - E5 - D5 - A4 - F4 - G4 - A#4 - D5 - C5 A#4 A4 - G4 - - - . .' },
    casa: { bpm: 90, wave: 'triangle', drums: 0, ch: 'F C Dm Bb F C Bb C',
      lead: 'C5 - A4 - F4 - A4 C5 E5 - D5 - C5 - G4 - F5 - D5 - A4 - D5 F5 F5 - D5 - A#4 - . . C5 - A4 - F4 - G4 A4 G4 - E4 - G4 - C5 - D5 - A#4 - F4 - D5 C5 C5 - - - . . . .' }
  };
  function parse(s) {
    const tok = s.lead.split(/\s+/).filter(Boolean), ev = [];
    tok.forEach((t, i) => { if (t === '-' || t === '.') return; let l = 1; while (tok[i + l] === '-') l++; ev[i] = [midi(t), l]; });
    return { ...s, len: tok.length, ev, chords: s.ch.split(' ') };
  }
  for (const k in SONGS) SONGS[k] = parse(SONGS[k]);

  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ac.createGain(); master.connect(ac.destination);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.connect(master);
    mus = ac.createGain(); mus.connect(comp);
    lead = ac.createBiquadFilter(); lead.type = 'lowpass'; lead.frequency.value = 2600; lead.connect(mus);
    sfxBus = ac.createGain(); sfxBus.connect(comp);
    amb = ac.createGain(); amb.connect(comp);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    applyVol();
    timer = setInterval(schedule, 25);
  }
  function applyVol() { if (!ac) return; const t = ac.currentTime; mus.gain.setTargetAtTime(vol.m * (night ? .5 : 1) * .9, t, .4); sfxBus.gain.setTargetAtTime(vol.s, t, .05); amb.gain.setTargetAtTime(vol.s * .9, t, .2); }
  function setVol(m, s) { if (m != null) vol.m = m; if (s != null) vol.s = s; try { localStorage.setItem('valle-sereno-opts', JSON.stringify(vol)); } catch (e) { } applyVol(); }

  function tone(type, f, t, len, peak, dest, o = {}) {
    const osc = ac.createOscillator(), g = ac.createGain(), a = o.a ?? .008, r = o.r ?? .06;
    osc.type = type; osc.frequency.setValueAtTime(f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + len);
    if (o.vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.5; lg.gain.value = f * .007; l.connect(lg).connect(osc.frequency); l.start(t + .12); l.stop(t + len + r); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.linearRampToValueAtTime(peak * (o.s ?? .55), t + a + (o.d ?? .08));
    g.gain.setValueAtTime(peak * (o.s ?? .55), t + Math.max(a + .01, len)); g.gain.linearRampToValueAtTime(0, t + len + r);
    osc.connect(g).connect(dest); osc.start(t); osc.stop(t + len + r + .02);
  }
  function noise(t, len, peak, dest, type = 'lowpass', f = 1000, o = {}) {
    const src = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noiseBuf; src.playbackRate.value = o.rate || 1; fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = o.q || .8;
    if (o.to) fl.frequency.exponentialRampToValueAtTime(o.to, t + len);
    g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    src.connect(fl).connect(g).connect(dest); src.start(t, Math.random()); src.stop(t + len + .02);
  }

  /* ---------- secuenciador ---------- */
  function schedule() {
    if (!ac || !want) return;
    if (!song) { song = SONGS[want]; songName = want; step = 0; nextT = ac.currentTime + .05; }
    if (nextT < ac.currentTime - .5) nextT = ac.currentTime + .05;
    while (nextT < ac.currentTime + .12) {
      if (step % 8 === 0 && songName !== want) { song = SONGS[want]; songName = want; step = 0; }
      const sd = 60 / song.bpm / 2;
      const i = step % song.len, bar = Math.floor(i / 8), pos = i % 8, [root, q] = CH[song.chords[bar]];
      const third = q === 'maj' ? 4 : 3, base = 48 + root;
      const e = song.ev[i];
      if (e) { const lv = night ? .045 : .07; tone(song.wave, hz(e[0]), nextT, e[1] * sd * .92, song.wave === 'sine' ? lv * 1.6 : song.wave === 'triangle' ? lv * 1.4 : lv, lead, { vib: e[1] > 1, r: .12 }); if (song.wave === 'sine') tone('sine', hz(e[0] + 12), nextT, .25, lv * .4, lead, { r: .3 }); }
      const bp = { 0: [0, 2], 3: [0, 1], 4: [7, 2], 6: [12, 1] }[pos];
      if (bp) tone('triangle', hz(base - 12 + bp[0]), nextT, bp[1] * sd * .85, .16, mus, { s: .8 });
      if (pos % 2 === 1) tone('square', hz(base + 12 + [0, third, 7, 12][(pos >> 1) % 4]), nextT, sd * .5, night ? .012 : .018, lead, { r: .05, s: .3 });
      if (song.drums && !night) { noise(nextT, .03, pos % 2 ? .02 : .035, mus, 'highpass', 7000); if (pos === 0 || pos === 4) tone('sine', 130, nextT, .08, .22, mus, { to: 45, s: .2 }); if (pos === 2 || pos === 6) noise(nextT, .09, .06, mus, 'bandpass', 1800); }
      nextT += sd; step++;
    }
  }
  function music(name) { want = name; }
  function setNight(n) { if (n !== night) { night = n; applyVol(); } }

  /* ---------- efectos ---------- */
  const N = n => hz(midi(n));
  const FX = {
    azada: t => { noise(t, .14, .5, sfxBus, 'lowpass', 900); tone('sine', 120, t, .1, .35, sfxBus, { to: 55 }); },
    tierra: t => { noise(t, .1, .3, sfxBus, 'lowpass', 600); },
    agua: t => { noise(t, .4, .22, sfxBus, 'bandpass', 2200, { to: 500, q: 1.5 }); tone('sine', 1300, t + .08, .05, .06, sfxBus, { to: 1900 }); tone('sine', 1100, t + .2, .05, .05, sfxBus, { to: 1700 }); },
    llenar: t => { noise(t, .6, .2, sfxBus, 'bandpass', 500, { to: 1600, q: 2 }); },
    martillo: t => { tone('square', 240, t, .05, .12, sfxBus, { to: 180 }); tone('triangle', 900, t, .14, .1, sfxBus); noise(t, .08, .2, sfxBus, 'highpass', 3000); },
    roca: t => { noise(t, .3, .55, sfxBus, 'lowpass', 1400, { to: 300 }); tone('square', 110, t, .14, .15, sfxBus, { to: 45 }); },
    arrancar: t => { noise(t, .12, .3, sfxBus, 'highpass', 1800, { to: 600 }); tone('sine', 400, t + .05, .06, .08, sfxBus, { to: 700 }); },
    sembrar: t => { noise(t, .07, .2, sfxBus, 'lowpass', 1200); [0, .06, .12].forEach(d => tone('sine', 900 + d * 2000, t + d, .03, .05, sfxBus)); },
    cosecha: t => { ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => tone('square', N(n), t + i * .055, .05, .07, sfxBus, { r: .08 })); },
    moneda: t => { tone('square', N('B5'), t, .07, .09, sfxBus); tone('square', N('E6'), t + .07, .25, .09, sfxBus, { r: .2 }); },
    blip: t => { tone('square', 880, t, .035, .06, sfxBus, { r: .03 }); },
    tick: t => { tone('square', 1320 + Math.random() * 160, t, .018, .018, sfxBus, { r: .01 }); },
    menu: t => { tone('square', 660, t, .04, .06, sfxBus); tone('square', 990, t + .05, .05, .06, sfxBus); },
    paso: t => { noise(t, .04, .05, sfxBus, 'lowpass', 500 + Math.random() * 300); },
    gallina: t => { tone('square', 760, t, .05, .06, sfxBus, { to: 520 }); tone('square', 900, t + .09, .07, .06, sfxBus, { to: 600 }); },
    error: t => { tone('square', 170, t, .09, .08, sfxBus); tone('square', 130, t + .1, .12, .08, sfxBus); },
    dormir: t => { ['G5', 'E5', 'C5', 'G4', 'C5'].forEach((n, i) => tone('triangle', N(n), t + i * .22, .2, .14, sfxBus, { r: .3 })); },
    mision: t => { ['C5', 'E5', 'G5', 'C6', 'E6'].forEach((n, i) => tone('square', N(n), t + i * .08, .07, .07, sfxBus)); tone('triangle', N('C6'), t + .4, .5, .12, sfxBus, { vib: 1, r: .4 }); },
    huevo: t => { tone('sine', 1000, t, .08, .1, sfxBus, { to: 1500 }); },
    puerta: t => { noise(t, .22, .25, sfxBus, 'lowpass', 500); tone('square', 95, t + .02, .07, .06, sfxBus); },
    cansado: t => { tone('triangle', 300, t, .5, .15, sfxBus, { to: 120 }); }
  };
  function sfx(n) { if (!ac || !FX[n]) return; FX[n](ac.currentTime + .005); }

  /* ---------- ambiente ---------- */
  function ambient(dt, f) {
    if (!ac) return;
    if (f.rain && !rainSrc) {
      rainSrc = ac.createBufferSource(); rainSrc.buffer = noiseBuf; rainSrc.loop = true;
      const fl = ac.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 1400; fl.Q.value = .4;
      rainGain = ac.createGain(); rainGain.gain.value = 0; rainGain.gain.setTargetAtTime(f.indoor ? .05 : .13, ac.currentTime, .6);
      rainSrc.connect(fl).connect(rainGain).connect(amb); rainSrc.start();
    } else if (!f.rain && rainSrc) { rainGain.gain.setTargetAtTime(0, ac.currentTime, .3); const s = rainSrc; setTimeout(() => s.stop(), 1500); rainSrc = null; }
    else if (rainSrc) rainGain.gain.setTargetAtTime(f.indoor ? .05 : .13, ac.currentTime, .6);
    if (f.indoor) return;
    if (f.birds) { birdT -= dt; if (birdT <= 0) { birdT = 3 + Math.random() * 6; const t = ac.currentTime, b = 2400 + Math.random() * 1200; for (let i = 0; i < 2 + (Math.random() * 3 | 0); i++) tone('sine', b, t + i * .11, .06, .035, amb, { to: b * 1.35, r: .03 }); } }
    if (f.crickets) { cricketT -= dt; if (cricketT <= 0) { cricketT = .6 + Math.random() * 1.6; const t = ac.currentTime; for (let i = 0; i < 3; i++) tone('sine', 4300, t + i * .05, .025, .018, amb, { r: .01 }); } }
  }

  return { init, music, sfx, setNight, ambient, setVol, vol, get on() { return !!ac; } };
})();
