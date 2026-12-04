/**
 * Luxury Double-Door Opening & Gentle Cinematic Whoosh Audio Engine
 *
 * 1. Automatically uses an optional licensed local asset if placed at
 *    `/src/assets/audio/luxury-door-open.mp3`.
 * 2. Provides a realistic, refined procedural Web Audio API soundscape as default:
 *    - Soft brass handle latch release (0–160ms)
 *    - Heavy luxury double-door glide with gentle cinematic air whoosh (100ms–1.65s)
 *    - Subtle warm champagne-gold harmonic swell fading out cleanly before voice narration
 * 3. Strictly obeys browser autoplay policies (invoked only inside user click).
 */

const CUSTOM_DOOR_ASSET_URL = '/src/assets/audio/luxury-door-open.mp3';

class LuxuryDoorAudioEngine {
  private ctx: AudioContext | null = null;
  private customBuffer: AudioBuffer | null = null;
  private assetChecked = false;
  private assetLoading = false;

  private getOrCreateContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private async tryLoadCustomAsset(ctx: AudioContext): Promise<void> {
    if (this.assetChecked || this.assetLoading) return;
    this.assetLoading = true;
    try {
      const response = await fetch(CUSTOM_DOOR_ASSET_URL, {
        method: 'GET',
        cache: 'force-cache',
      });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.startsWith('audio/')) {
        const arrayBuffer = await response.arrayBuffer();
        if (arrayBuffer.byteLength > 256) {
          this.customBuffer = await ctx.decodeAudioData(arrayBuffer);
        }
      }
    } catch {
      // Optional local audio file not supplied; procedural luxury door sound remains active
    } finally {
      this.assetChecked = true;
      this.assetLoading = false;
    }
  }

  private createPinkishNoiseBuffer(
    ctx: AudioContext,
    durationSec: number
  ): AudioBuffer {
    const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.018) * 1.4;
      }
    }

    return buffer;
  }

  private synthesizeLuxuryDoorOpening(ctx: AudioContext): void {
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.42, now + 0.04);
    masterGain.gain.setValueAtTime(0.42, now + 1.25);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 1.82);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, now);
    compressor.knee.setValueAtTime(14, now);
    compressor.ratio.setValueAtTime(4, now);
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    // 1. Subtle Brass Handle Latch Unclick (0ms–110ms)
    const latchOsc = ctx.createOscillator();
    latchOsc.type = 'triangle';
    latchOsc.frequency.setValueAtTime(310, now);
    latchOsc.frequency.exponentialRampToValueAtTime(92, now + 0.055);

    const latchFilter = ctx.createBiquadFilter();
    latchFilter.type = 'bandpass';
    latchFilter.frequency.setValueAtTime(460, now);
    latchFilter.Q.setValueAtTime(1.5, now);

    const latchGain = ctx.createGain();
    latchGain.gain.setValueAtTime(0.001, now);
    latchGain.gain.exponentialRampToValueAtTime(0.28, now + 0.006);
    latchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    latchOsc.connect(latchFilter);
    latchFilter.connect(latchGain);
    latchGain.connect(masterGain);
    latchOsc.start(now);
    latchOsc.stop(now + 0.1);

    // 2. Heavy Architectural Double-Door Glide + Gentle Cinematic Whoosh (0.08s–1.70s)
    const whooshSource = ctx.createBufferSource();
    whooshSource.buffer = this.createPinkishNoiseBuffer(ctx, 1.85);

    const whooshFilter = ctx.createBiquadFilter();
    whooshFilter.type = 'bandpass';
    whooshFilter.frequency.setValueAtTime(115, now + 0.06);
    whooshFilter.frequency.exponentialRampToValueAtTime(420, now + 0.72);
    whooshFilter.frequency.exponentialRampToValueAtTime(160, now + 1.65);
    whooshFilter.Q.setValueAtTime(0.95, now + 0.06);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.001, now + 0.05);
    whooshGain.gain.exponentialRampToValueAtTime(0.55, now + 0.55);
    whooshGain.gain.exponentialRampToValueAtTime(0.22, now + 1.25);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 1.72);

    whooshSource.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(masterGain);
    whooshSource.start(now + 0.05);
    whooshSource.stop(now + 1.8);

    // 3. Soft Low Weighted Wood/Hall Resonance (gives heavy luxury door feel without loudness)
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(76, now + 0.06);
    bodyOsc.frequency.exponentialRampToValueAtTime(52, now + 1.4);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.001, now + 0.06);
    bodyGain.gain.exponentialRampToValueAtTime(0.14, now + 0.35);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 1.48);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(masterGain);
    bodyOsc.start(now + 0.06);
    bodyOsc.stop(now + 1.55);

    // 4. Hushed Golden Light Reveal Shimmer (fades out cleanly before welcome voice starts)
    const shimmerNotes = [293.66, 440.0, 587.33]; // Warm open fifths
    shimmerNotes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.18 + idx * 0.09);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now + 0.18 + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.52 + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now + 0.18 + idx * 0.09);
      osc.stop(now + 1.72);
    });
  }

  public play(enabled: boolean): void {
    if (!enabled) return;

    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    if (!this.assetChecked) {
      void this.tryLoadCustomAsset(ctx);
    }

    if (this.customBuffer) {
      try {
        const source = ctx.createBufferSource();
        source.buffer = this.customBuffer;
        const gain = ctx.createGain();
        gain.gain.value = 0.45;
        source.connect(gain);
        gain.connect(ctx.destination);
        source.start(0);
        return;
      } catch {
        // Fallback to procedural door synthesizer
      }
    }

    this.synthesizeLuxuryDoorOpening(ctx);
  }
}

export const luxuryDoorAudio = new LuxuryDoorAudioEngine();
