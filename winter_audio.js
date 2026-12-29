(() => {
  const IS_STATIC = Boolean(new URLSearchParams(location.search).get("static"));
  const MUTE_KEY = "wl_winter_audio_muted_v1";

  let ctx = null;
  let master = null;
  let crackleNode = null;
  let rumbleGain = null;
  let reverbIn = null;
  let playing = false;
  let userMuted = false;
  let chordTimer = null;
  let stepIdx = 0;

  try { userMuted = sessionStorage.getItem(MUTE_KEY) === "1"; } catch {}

  // Cozy Erik Satie / Midnight Winter Felt Piano progression: Cmaj9 -> Am9 -> Fmaj7 -> G6sus4
  const PROG = [
    { bass: 130.81, notes: [261.63, 329.63, 392.0, 493.88, 587.33] }, // Cmaj9
    { bass: 110.00, notes: [220.00, 261.63, 329.63, 392.0, 493.88] }, // Am9
    { bass: 87.31,  notes: [174.61, 220.00, 261.63, 329.63, 440.00] }, // Fmaj7
    { bass: 98.00,  notes: [196.00, 246.94, 293.66, 329.63, 440.00] }, // G6
  ];

  function ensureAudio() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0.0001;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    master.connect(comp);
    comp.connect(ctx.destination);

    // Warm winter hall stereo delay/reverb bus for felt piano
    reverbIn = ctx.createGain();
    reverbIn.gain.value = 0.38;
    const d1 = ctx.createDelay(1.2); d1.delayTime.value = 0.34;
    const d2 = ctx.createDelay(1.2); d2.delayTime.value = 0.58;
    const fb = ctx.createGain(); fb.gain.value = 0.36;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1600;
    reverbIn.connect(d1); d1.connect(lp); lp.connect(d2); d2.connect(fb); fb.connect(d1);
    d1.connect(master); d2.connect(master);

    // Continuous cozy hearth rumble + stochastic crackling fire embers buffer (4s loop)
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp1 = 0, lp2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        lp1 += 0.015 * (w - lp1); // warm hearth rumble
        lp2 += 0.14 * (w - lp2);  // soft ember hiss
        // Occasional warm wood crackle spark
        let pop = 0;
        if (Math.random() < 0.00028) {
          pop = (Math.random() * 0.7 + 0.3) * (Math.random() < 0.5 ? 1 : -1);
        }
        data[i] = lp1 * 0.48 + lp2 * 0.04 + pop * 0.45;
      }
    }
    crackleNode = ctx.createBufferSource();
    crackleNode.buffer = buf;
    crackleNode.loop = true;

    const fireFilter = ctx.createBiquadFilter();
    fireFilter.type = "lowpass";
    fireFilter.frequency.value = 1850;

    rumbleGain = ctx.createGain();
    rumbleGain.gain.value = 0.34;

    crackleNode.connect(fireFilter);
    fireFilter.connect(rumbleGain);
    rumbleGain.connect(master);
    crackleNode.start();
    return true;
  }

  function playFeltPianoNote(freq, delaySec, vol = 0.12, dur = 3.2) {
    if (!ctx || !master) return;
    const now = ctx.currentTime + delaySec;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1450, now);
    lp.frequency.exponentialRampToValueAtTime(340, now + dur);

    const g1 = ctx.createGain(); g1.gain.value = 0.82;
    const g2 = ctx.createGain(); g2.gain.value = 0.16;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + 0.025);
    env.gain.exponentialRampToValueAtTime(vol * 0.28, now + 0.75);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc1.connect(g1); g1.connect(lp);
    osc2.connect(g2); g2.connect(lp);
    lp.connect(env);
    env.connect(master);
    if (reverbIn) env.connect(reverbIn);

    osc1.start(now); osc2.start(now);
    osc1.stop(now + dur + 0.1); osc2.stop(now + dur + 0.1);
  }

  function playBar() {
    if (!playing || !ctx) return;
    const chord = PROG[stepIdx % PROG.length];
    // Warm bass root note
    playFeltPianoNote(chord.bass, 0.0, 0.14, 3.6);
    // Gentle rolled midnight piano arpeggio
    chord.notes.forEach((n, idx) => {
      playFeltPianoNote(n, 0.12 + idx * 0.18, 0.075 - idx * 0.006, 3.1);
    });
    // Delicate high sparkle bell note on half-bar
    const top = chord.notes[chord.notes.length - 1] * 2;
    playFeltPianoNote(top, 1.95, 0.036, 2.4);
    stepIdx++;
  }

  function syncButtons() {
    document.querySelectorAll("[data-audio-toggle]").forEach((btn) => {
      btn.classList.toggle("playing", playing);
      btn.setAttribute("aria-pressed", String(playing));
      const lbl = btn.querySelector("[data-audio-lbl]");
      if (lbl) lbl.textContent = playing ? "Fireplace & Piano On" : "Fireplace & Piano";
    });
  }

  function start() {
    if (playing) return;
    if (!ensureAudio()) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    playing = true;
    userMuted = false;
    try { sessionStorage.setItem(MUTE_KEY, "0"); } catch {}
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.75, ctx.currentTime, 0.35);
    playBar();
    chordTimer = setInterval(playBar, 3800);
    syncButtons();
  }

  function stop() {
    playing = false;
    userMuted = true;
    try { sessionStorage.setItem(MUTE_KEY, "1"); } catch {}
    if (chordTimer) { clearInterval(chordTimer); chordTimer = null; }
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18);
    }
    syncButtons();
  }

  function bookClick(pitch = 620) {
    if (!playing || !ctx || !master) return;
    playFeltPianoNote(pitch, 0, 0.055, 0.45);
  }

  function unlockChime() {
    if (!playing || !ctx || !master) return;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => playFeltPianoNote(f, i * 0.07, 0.09, 1.8));
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-audio-toggle]");
    if (btn) {
      e.stopPropagation();
      if (playing) stop(); else start();
    }
  });

  if (!IS_STATIC) {
    const boot = (e) => {
      if (e.target.closest("[data-audio-toggle]")) return;
      if (!userMuted && !playing) start();
      window.removeEventListener("pointerdown", boot);
      window.removeEventListener("keydown", boot);
    };
    window.addEventListener("pointerdown", boot, { passive: true });
    window.addEventListener("keydown", boot, { passive: true });
  } else {
    document.querySelectorAll("[data-audio-toggle]").forEach((btn) => {
      btn.classList.add("playing");
      const lbl = btn.querySelector("[data-audio-lbl]");
      if (lbl) lbl.textContent = "Fireplace & Piano On";
    });
  }

  window.WL_AUDIO = { start, stop, bookClick, unlockChime, isPlaying: () => playing };
})();
