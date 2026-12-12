import { Injectable, signal } from '@angular/core';
import { loadJson, saveJson } from '../../customer/services/local-store';

/** Plays short chimes with the Web Audio API, so no audio files are needed. */
@Injectable({ providedIn: 'root' })
export class SoundService {
  readonly enabled = signal<boolean>(loadJson<boolean>('byo-sound', true));
  private ctx: AudioContext | null = null;

  toggle(): void {
    this.enabled.update((v) => !v);
    saveJson('byo-sound', this.enabled());
    if (this.enabled()) { this.unlock(); this.chime('alert'); }
  }

  /** Browsers only allow sound after a click; call this from any user gesture. */
  unlock(): void {
    try {
      this.ctx ??= new (window.AudioContext || (window as any).webkitAudioContext)();
      if (this.ctx.state === 'suspended') void this.ctx.resume();
    } catch { /* no audio available */ }
  }

  chime(kind: 'order' | 'alert' = 'order'): void {
    if (!this.enabled() || !this.ctx || this.ctx.state !== 'running') return;
    const notes = kind === 'order' ? [880, 1175, 1568] : [660, 520];
    const t0 = this.ctx.currentTime;
    notes.forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0, t0 + i * 0.16);
      gain.gain.linearRampToValueAtTime(0.28, t0 + i * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + i * 0.16 + 0.34);
      osc.connect(gain).connect(this.ctx!.destination);
      osc.start(t0 + i * 0.16);
      osc.stop(t0 + i * 0.16 + 0.36);
    });
  }
}
