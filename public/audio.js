// Web Audio API Synthesizer Sound Engine — zero external audio assets required
(function () {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.isMuted = false;
      this.isMusicOn = false;
      this.musicTimer = null;
      this.step = 0;
      this.masterGain = null;
      try {
        this.isMuted = localStorage.getItem('jq_muted') === '1';
      } catch {}
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.25;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, { type = 'sine', duration = 0.14, delay = 0, volume = 0.4, slideTo = null } = {}) {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), start + duration);
      }

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    }

    click() {
      this.tone(620, { type: 'triangle', duration: 0.045, volume: 0.18, slideTo: 420 });
    }

    zap() {
      this.tone(920, { type: 'sawtooth', duration: 0.09, volume: 0.16, slideTo: 180 });
      this.tone(1320, { type: 'triangle', duration: 0.07, delay: 0.02, volume: 0.14, slideTo: 520 });
    }

    correct(combo = 1) {
      const pitchBoost = Math.pow(1.06, Math.min(combo - 1, 8));
      this.tone(523.25 * pitchBoost, { type: 'triangle', duration: 0.12, volume: 0.35 });
      this.tone(659.25 * pitchBoost, { type: 'triangle', duration: 0.14, delay: 0.07, volume: 0.35 });
      this.tone(783.99 * pitchBoost, { type: 'sine', duration: 0.22, delay: 0.14, volume: 0.32 });
    }

    wrong() {
      this.tone(220, { type: 'sawtooth', duration: 0.18, volume: 0.22, slideTo: 165 });
      this.tone(165, { type: 'square', duration: 0.24, delay: 0.09, volume: 0.16, slideTo: 120 });
    }

    xp() {
      this.tone(880, { type: 'sine', duration: 0.08, volume: 0.22 });
      this.tone(1174.66, { type: 'sine', duration: 0.12, delay: 0.06, volume: 0.24 });
    }

    levelUp() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.tone(n, { type: 'triangle', duration: 0.22, delay: i * 0.085, volume: 0.35 });
      });
    }

    bossClear() {
      const chord = [
        [261.63, 0],
        [329.63, 0.07],
        [392.0, 0.14],
        [523.25, 0.21],
        [659.25, 0.28],
        [783.99, 0.36],
        [1046.5, 0.44],
      ];
      chord.forEach(([freq, delay]) => {
        this.tone(freq, { type: 'triangle', duration: 0.45, delay, volume: 0.32 });
      });
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      try {
        localStorage.setItem('jq_muted', this.isMuted ? '1' : '0');
      } catch {}
      if (!this.isMuted) this.click();
      return this.isMuted;
    }

    playFocusNote() {
      if (!this.isMusicOn || this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      // Gentle pentatonic ambient lo-fi focus pulse (C4 pentatonic)
      const melody = [261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 392.0];
      const bass = [130.81, 130.81, 146.83, 146.83, 164.81, 164.81, 146.83, 130.81];
      const idx = this.step % melody.length;

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = melody[idx];
      const now = ctx.currentTime;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.055, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.0);

      if (this.step % 2 === 0) {
        const bOsc = ctx.createOscillator();
        const bG = ctx.createGain();
        bOsc.type = 'triangle';
        bOsc.frequency.value = bass[idx];
        bG.gain.setValueAtTime(0.0001, now);
        bG.gain.linearRampToValueAtTime(0.04, now + 0.12);
        bG.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
        bOsc.connect(bG);
        bG.connect(this.masterGain);
        bOsc.start(now);
        bOsc.stop(now + 1.65);
      }

      this.step++;
    }

    toggleFocusMusic() {
      this.isMusicOn = !this.isMusicOn;
      if (this.isMusicOn) {
        if (this.isMuted) {
          this.isMuted = false;
          try { localStorage.setItem('jq_muted', '0'); } catch {}
        }
        this.ensureContext();
        this.playFocusNote();
        this.musicTimer = setInterval(() => this.playFocusNote(), 1050);
      } else if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      return this.isMusicOn;
    }
  }

  window.SoundFX = new SoundEngine();
})();
