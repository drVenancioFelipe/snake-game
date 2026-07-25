class SoundEffects {
  private audioCtx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    // Resume context if suspended (browser security blocks autoplay)
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch((err) => console.warn('Could not resume AudioContext', err));
    }
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
  }

  public getMute(): boolean {
    return this.isMuted;
  }

  public playEat() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();

      osc.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);

      // Clean arcade beep with rising pitch
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now); // C5 note
      osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08); // C6 note (octave up)

      gainNode.gain.setValueAtTime(0.15, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch (e) {
      console.warn('Failed to play eat sound effect', e);
    }
  }

  public playGameOver() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const noise = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();

      osc.connect(gainNode);
      noise.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);

      // Sawtooth oscillator descending in pitch
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.linearRampToValueAtTime(60, now + 0.45);

      // Noise oscillator for explosion crunch
      noise.type = 'square';
      noise.frequency.setValueAtTime(120, now);
      noise.frequency.linearRampToValueAtTime(30, now + 0.3);

      gainNode.gain.setValueAtTime(0.2, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

      osc.start(now);
      noise.start(now);
      osc.stop(now + 0.5);
      noise.stop(now + 0.5);
    } catch (e) {
      console.warn('Failed to play game over sound effect', e);
    }
  }
}

export const sfx = new SoundEffects();
export default sfx;
