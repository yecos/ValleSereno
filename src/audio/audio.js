// Audio y opciones (volumen, música, efectos). Extraído sin cambios.
export const audioEngine = (() => {
    let l = null,
      c,
      T,
      M,
      k,
      d,
      x,
      Z = null,
      G = "",
      R = "",
      va = 0,
      z = 0,
      I = !1,
      U = null,
      ta = null,
      ya = 3,
      Sa = 2;
    const F = { m: 0.55, s: 0.8 };
    try {
      Object.assign(F, JSON.parse(localStorage.getItem("valle-sereno-opts") || "{}"));
    } catch {}
    const h = {
        C: 0,
        "C#": 1,
        D: 2,
        "D#": 3,
        E: 4,
        F: 5,
        "F#": 6,
        G: 7,
        "G#": 8,
        A: 9,
        "A#": 10,
        B: 11,
      },
      b = (B) => {
        const sa = B.match(/^([A-G]#?)(\d)$/);
        return h[sa[1]] + (+sa[2] + 1) * 12;
      },
      v = (B) => 440 * Math.pow(2, (B - 69) / 12),
      w = {
        C: [0, "maj"],
        Am: [9, "min"],
        F: [5, "maj"],
        G: [7, "maj"],
        Dm: [2, "min"],
        Em: [4, "min"],
        D: [2, "maj"],
        E: [4, "maj"],
        Bb: [10, "maj"],
        Gm: [7, "min"],
      },
      P = {
        primavera: {
          bpm: 112,
          wave: "square",
          drums: 1,
          ch: "C Am F G C Am Dm G",
          lead: "G4 - E4 G4 C5 - B4 A4 A4 - E4 A4 C5 - B4 A4 A4 - F4 A4 C5 - D5 C5 B4 - G4 A4 B4 - . . C5 - E5 - D5 C5 B4 C5 A4 - C5 - B4 A4 G4 A4 F4 - A4 - D5 - C5 B4 G4 - - - . . . .",
        },
        verano: {
          bpm: 128,
          wave: "square",
          drums: 1,
          ch: "G Em C D G Em Am D",
          lead: "D5 - B4 D5 G5 - F#5 E5 E5 - B4 E5 G5 - F#5 E5 E5 - C5 E5 G5 - A5 G5 F#5 - - E5 D5 - . . B4 D5 G5 - B5 - A5 G5 G5 - E5 - D5 B4 D5 E5 C5 - E5 - A5 - G5 F#5 D5 - - - . . . .",
        },
        otono: {
          bpm: 96,
          wave: "triangle",
          drums: 0,
          ch: "Am F C G Am F G E",
          lead: "A4 - C5 - E5 - D5 C5 C5 - A4 - F4 - G4 A4 G4 - E4 - G4 - C5 B4 B4 - - - D5 - . . E5 - D5 C5 B4 - A4 - F4 - A4 - C5 - B4 A4 G4 - B4 - D5 - C5 B4 G#4 - - - . . . .",
        },
        invierno: {
          bpm: 84,
          wave: "sine",
          drums: 0,
          ch: "F Dm Bb C F Dm Gm C",
          lead: "A4 - - C5 F5 - E5 - D5 - - A4 F4 - . . D5 - - F5 A#4 - C5 - C5 - - - G4 - . . F4 A4 C5 - A4 C5 F5 - E5 - D5 - A4 - F4 - G4 - A#4 - D5 - C5 A#4 A4 - G4 - - - . .",
        },
        casa: {
          bpm: 90,
          wave: "triangle",
          drums: 0,
          ch: "F C Dm Bb F C Bb C",
          lead: "C5 - A4 - F4 - A4 C5 E5 - D5 - C5 - G4 - F5 - D5 - A4 - D5 F5 F5 - D5 - A#4 - . . C5 - A4 - F4 - G4 A4 G4 - E4 - G4 - C5 - D5 - A#4 - F4 - D5 C5 C5 - - - . . . .",
        },
      };
    function aa(B) {
      const sa = B.lead.split(/\s+/).filter(Boolean),
        ia = [];
      return (
        sa.forEach((Ca, Fa) => {
          if (Ca === "-" || Ca === ".") return;
          let fe = 1;
          for (; sa[Fa + fe] === "-";) fe++;
          ia[Fa] = [b(Ca), fe];
        }),
        { ...B, len: sa.length, ev: ia, chords: B.ch.split(" ") }
      );
    }
    for (const B in P) P[B] = aa(P[B]);
    function na() {
      if (l) {
        l.state === "suspended" && l.resume();
        return;
      }
      try {
        l = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        return;
      }
      ((c = l.createGain()), c.connect(l.destination));
      const B = l.createDynamicsCompressor();
      ((B.threshold.value = -18),
        (B.ratio.value = 3),
        B.connect(c),
        (T = l.createGain()),
        T.connect(B),
        (M = l.createBiquadFilter()),
        (M.type = "lowpass"),
        (M.frequency.value = 2600),
        M.connect(T),
        (k = l.createGain()),
        k.connect(B),
        (d = l.createGain()),
        d.connect(B),
        (x = l.createBuffer(1, l.sampleRate * 2, l.sampleRate)));
      const sa = x.getChannelData(0);
      for (let ia = 0; ia < sa.length; ia++) sa[ia] = Math.random() * 2 - 1;
      (ha(), setInterval(f, 25));
    }
    function ha() {
      if (!l) return;
      const B = l.currentTime;
      (T.gain.setTargetAtTime(F.m * (I ? 0.5 : 1) * 0.9, B, 0.4),
        k.gain.setTargetAtTime(F.s, B, 0.05),
        d.gain.setTargetAtTime(F.s * 0.9, B, 0.2));
    }
    function g(B, sa) {
      (B != null && (F.m = B), sa != null && (F.s = sa));
      try {
        localStorage.setItem("valle-sereno-opts", JSON.stringify(F));
      } catch {}
      ha();
    }
    function i(B, sa, ia, Ca, Fa, fe, E = {}) {
      const O = l.createOscillator(),
        D = l.createGain(),
        ra = E.a ?? 0.008,
        xa = E.r ?? 0.06;
      if (
        ((O.type = B),
        O.frequency.setValueAtTime(sa, ia),
        E.to && O.frequency.exponentialRampToValueAtTime(E.to, ia + Ca),
        E.vib)
      ) {
        const Aa = l.createOscillator(),
          fa = l.createGain();
        ((Aa.frequency.value = 5.5),
          (fa.gain.value = sa * 0.007),
          Aa.connect(fa).connect(O.frequency),
          Aa.start(ia + 0.12),
          Aa.stop(ia + Ca + xa));
      }
      (D.gain.setValueAtTime(0, ia),
        D.gain.linearRampToValueAtTime(Fa, ia + ra),
        D.gain.linearRampToValueAtTime(Fa * (E.s ?? 0.55), ia + ra + (E.d ?? 0.08)),
        D.gain.setValueAtTime(Fa * (E.s ?? 0.55), ia + Math.max(ra + 0.01, Ca)),
        D.gain.linearRampToValueAtTime(0, ia + Ca + xa),
        O.connect(D).connect(fe),
        O.start(ia),
        O.stop(ia + Ca + xa + 0.02));
    }
    function y(B, sa, ia, Ca, Fa = "lowpass", fe = 1e3, E = {}) {
      const O = l.createBufferSource(),
        D = l.createBiquadFilter(),
        ra = l.createGain();
      ((O.buffer = x),
        (O.playbackRate.value = E.rate || 1),
        (D.type = Fa),
        D.frequency.setValueAtTime(fe, B),
        (D.Q.value = E.q || 0.8),
        E.to && D.frequency.exponentialRampToValueAtTime(E.to, B + sa),
        ra.gain.setValueAtTime(ia, B),
        ra.gain.exponentialRampToValueAtTime(0.001, B + sa),
        O.connect(D).connect(ra).connect(Ca),
        O.start(B, Math.random()),
        O.stop(B + sa + 0.02));
    }
    function f() {
      if (!(!l || !R))
        for (
          Z || ((Z = P[R]), (G = R), (va = 0), (z = l.currentTime + 0.05)),
            z < l.currentTime - 0.5 && (z = l.currentTime + 0.05);
          z < l.currentTime + 0.12;
        ) {
          va % 8 === 0 && G !== R && ((Z = P[R]), (G = R), (va = 0));
          const B = 60 / Z.bpm / 2,
            sa = va % Z.len,
            ia = Math.floor(sa / 8),
            Ca = sa % 8,
            [Fa, fe] = w[Z.chords[ia]],
            E = fe === "maj" ? 4 : 3,
            O = 48 + Fa,
            D = Z.ev[sa];
          if (D) {
            const xa = I ? 0.045 : 0.07;
            (i(
              Z.wave,
              v(D[0]),
              z,
              D[1] * B * 0.92,
              Z.wave === "sine" ? xa * 1.6 : Z.wave === "triangle" ? xa * 1.4 : xa,
              M,
              { vib: D[1] > 1, r: 0.12 },
            ),
              Z.wave === "sine" && i("sine", v(D[0] + 12), z, 0.25, xa * 0.4, M, { r: 0.3 }));
          }
          const ra = { 0: [0, 2], 3: [0, 1], 4: [7, 2], 6: [12, 1] }[Ca];
          (ra && i("triangle", v(O - 12 + ra[0]), z, ra[1] * B * 0.85, 0.16, T, { s: 0.8 }),
            Ca % 2 === 1 &&
              i(
                "square",
                v(O + 12 + [0, E, 7, 12][(Ca >> 1) % 4]),
                z,
                B * 0.5,
                I ? 0.012 : 0.018,
                M,
                { r: 0.05, s: 0.3 },
              ),
            Z.drums &&
              !I &&
              (y(z, 0.03, Ca % 2 ? 0.02 : 0.035, T, "highpass", 7e3),
              (Ca === 0 || Ca === 4) && i("sine", 130, z, 0.08, 0.22, T, { to: 45, s: 0.2 }),
              (Ca === 2 || Ca === 6) && y(z, 0.09, 0.06, T, "bandpass", 1800)),
            (z += B),
            va++);
        }
    }
    function p(B) {
      R = B;
    }
    function A(B) {
      B !== I && ((I = B), ha());
    }
    const W = (B) => v(b(B)),
      _ = {
        azada: (B) => {
          (y(B, 0.14, 0.5, k, "lowpass", 900), i("sine", 120, B, 0.1, 0.35, k, { to: 55 }));
        },
        tierra: (B) => {
          y(B, 0.1, 0.3, k, "lowpass", 600);
        },
        agua: (B) => {
          (y(B, 0.4, 0.22, k, "bandpass", 2200, { to: 500, q: 1.5 }),
            i("sine", 1300, B + 0.08, 0.05, 0.06, k, { to: 1900 }),
            i("sine", 1100, B + 0.2, 0.05, 0.05, k, { to: 1700 }));
        },
        llenar: (B) => {
          y(B, 0.6, 0.2, k, "bandpass", 500, { to: 1600, q: 2 });
        },
        martillo: (B) => {
          (i("square", 240, B, 0.05, 0.12, k, { to: 180 }),
            i("triangle", 900, B, 0.14, 0.1, k),
            y(B, 0.08, 0.2, k, "highpass", 3e3));
        },
        roca: (B) => {
          (y(B, 0.3, 0.55, k, "lowpass", 1400, { to: 300 }),
            i("square", 110, B, 0.14, 0.15, k, { to: 45 }));
        },
        arrancar: (B) => {
          (y(B, 0.12, 0.3, k, "highpass", 1800, { to: 600 }),
            i("sine", 400, B + 0.05, 0.06, 0.08, k, { to: 700 }));
        },
        sembrar: (B) => {
          (y(B, 0.07, 0.2, k, "lowpass", 1200),
            [0, 0.06, 0.12].forEach((sa) => i("sine", 900 + sa * 2e3, B + sa, 0.03, 0.05, k)));
        },
        cosecha: (B) => {
          ["C6", "E6", "G6", "C7"].forEach((sa, ia) =>
            i("square", W(sa), B + ia * 0.055, 0.05, 0.07, k, { r: 0.08 }),
          );
        },
        moneda: (B) => {
          (i("square", W("B5"), B, 0.07, 0.09, k),
            i("square", W("E6"), B + 0.07, 0.25, 0.09, k, { r: 0.2 }));
        },
        blip: (B) => {
          i("square", 880, B, 0.035, 0.06, k, { r: 0.03 });
        },
        tick: (B) => {
          i("square", 1320 + Math.random() * 160, B, 0.018, 0.018, k, { r: 0.01 });
        },
        menu: (B) => {
          (i("square", 660, B, 0.04, 0.06, k), i("square", 990, B + 0.05, 0.05, 0.06, k));
        },
        paso: (B) => {
          y(B, 0.04, 0.05, k, "lowpass", 500 + Math.random() * 300);
        },
        gallina: (B) => {
          (i("square", 760, B, 0.05, 0.06, k, { to: 520 }),
            i("square", 900, B + 0.09, 0.07, 0.06, k, { to: 600 }));
        },
        error: (B) => {
          (i("square", 170, B, 0.09, 0.08, k), i("square", 130, B + 0.1, 0.12, 0.08, k));
        },
        dormir: (B) => {
          ["G5", "E5", "C5", "G4", "C5"].forEach((sa, ia) =>
            i("triangle", W(sa), B + ia * 0.22, 0.2, 0.14, k, { r: 0.3 }),
          );
        },
        mision: (B) => {
          (["C5", "E5", "G5", "C6", "E6"].forEach((sa, ia) =>
            i("square", W(sa), B + ia * 0.08, 0.07, 0.07, k),
          ),
            i("triangle", W("C6"), B + 0.4, 0.5, 0.12, k, { vib: 1, r: 0.4 }));
        },
        huevo: (B) => {
          i("sine", 1e3, B, 0.08, 0.1, k, { to: 1500 });
        },
        puerta: (B) => {
          (y(B, 0.22, 0.25, k, "lowpass", 500), i("square", 95, B + 0.02, 0.07, 0.06, k));
        },
        cansado: (B) => {
          i("triangle", 300, B, 0.5, 0.15, k, { to: 120 });
        },
      };
    function K(B) {
      !l || !_[B] || _[B](l.currentTime + 0.005);
    }
    function oa(B, sa) {
      if (l) {
        if (sa.rain && !U) {
          ((U = l.createBufferSource()), (U.buffer = x), (U.loop = !0));
          const ia = l.createBiquadFilter();
          ((ia.type = "bandpass"),
            (ia.frequency.value = 1400),
            (ia.Q.value = 0.4),
            (ta = l.createGain()),
            (ta.gain.value = 0),
            ta.gain.setTargetAtTime(sa.indoor ? 0.05 : 0.13, l.currentTime, 0.6),
            U.connect(ia).connect(ta).connect(d),
            U.start());
        } else if (!sa.rain && U) {
          ta.gain.setTargetAtTime(0, l.currentTime, 0.3);
          const ia = U;
          (setTimeout(() => ia.stop(), 1500), (U = null));
        } else U && ta.gain.setTargetAtTime(sa.indoor ? 0.05 : 0.13, l.currentTime, 0.6);
        if (!sa.indoor) {
          if (sa.birds && ((ya -= B), ya <= 0)) {
            ya = 3 + Math.random() * 6;
            const ia = l.currentTime,
              Ca = 2400 + Math.random() * 1200;
            for (let Fa = 0; Fa < 2 + ((Math.random() * 3) | 0); Fa++)
              i("sine", Ca, ia + Fa * 0.11, 0.06, 0.035, d, { to: Ca * 1.35, r: 0.03 });
          }
          if (sa.crickets && ((Sa -= B), Sa <= 0)) {
            Sa = 0.6 + Math.random() * 1.6;
            const ia = l.currentTime;
            for (let Ca = 0; Ca < 3; Ca++)
              i("sine", 4300, ia + Ca * 0.05, 0.025, 0.018, d, { r: 0.01 });
          }
        }
      }
    }
    return {
      init: na,
      music: p,
      sfx: K,
      setNight: A,
      ambient: oa,
      setVol: g,
      vol: F,
      get on() {
        return !!l;
      },
    };
  })();
