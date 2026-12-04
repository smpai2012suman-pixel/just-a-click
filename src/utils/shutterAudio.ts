/**
 * Authentic DSLR Mechanical Shutter Audio Engine
 *
 * 1. Checks if an optional licensed local asset exists at `/src/assets/audio/dslr-shutter.mp3`.
 * 2. Uses a realistic procedural Web Audio API two-stage mechanical DSLR shutter
 *    synthesizer (mirror flip + 1st curtain release -> 2nd curtain close + mirror return)
 *    as the zero-dependency built-in sound engine.
 * 3. Strictly respects browser autoplay policies (initialized only on user gesture)
 *    and enforces a cooldown to prevent harsh overlapping audio on rapid clicks.
 */

const CUSTOM_SHUTTER_ASSET_URL = '/src/assets/audio/dslr-shutter.mp3';
const MIN_SHUTTER_INTERVAL_MS = 135;

class DslrShutterAudioEngine {
  private ctx: AudioContext | null = null;
  private customBuffer: AudioBuffer | null = null;
  private assetChecked = false;
  private assetLoading = false;
  private lastPlayedAt = 0;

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
      const response = await fetch(CUSTOM_SHUTTER_ASSET_URL, {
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
      // Optional local asset not present; procedural mechanical DSLR shutter remains active
    } finally {
      this.assetChecked = true;
      this.assetLoading = false;
    }
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Crisp transient-weighted mechanical noise
      data[i] = (Math.random() * 2 - 1) * Math.exp((-i / length) * 2.8);
    }
    return buffer;
  }

  private synthesizeMechanicalShutter(
    ctx: AudioContext,
    enhanced: boolean
  ): void {
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    const volume = enhanced ? 0.38 : 0.27;
    masterGain.gain.setValueAtTime(volume, now);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, now);
    compressor.knee.setValueAtTime(12, now);
    compressor.ratio.setValueAtTime(6, now);
    compressor.attack.setValueAtTime(0.002, now);
    compressor.release.setValueAtTime(0.06, now);

    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    // STAGE 1 (0ms): Mirror flip-up + first focal-plane curtain snap
    const curtain1Source = ctx.createBufferSource();
    curtain1Source.buffer = this.createNoiseBuffer(ctx, 0.028);

    const curtain1Filter = ctx.createBiquadFilter();
    curtain1Filter.type = 'bandpass';
    curtain1Filter.frequency.setValueAtTime(enhanced ? 2350 : 2600, now);
    curtain1Filter.Q.setValueAtTime(1.8, now);

    const curtain1Gain = ctx.createGain();
    curtain1Gain.gain.setValueAtTime(0.001, now);
    curtain1Gain.gain.exponentialRampToValueAtTime(0.95, now + 0.0025);
    curtain1Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

    curtain1Source.connect(curtain1Filter);
    curtain1Filter.connect(curtain1Gain);
    curtain1Gain.connect(masterGain);
    curtain1Source.start(now);
    curtain1Source.stop(now + 0.028);

    // Subtle SLR mirror damper body thump
    const mirrorOsc = ctx.createOscillator();
    mirrorOsc.type = 'triangle';
    mirrorOsc.frequency.setValueAtTime(enhanced ? 180 : 165, now);
    mirrorOsc.frequency.exponentialRampToValueAtTime(56, now + 0.022);

    const mirrorGain = ctx.createGain();
    mirrorGain.gain.setValueAtTime(0.001, now);
    mirrorGain.gain.exponentialRampToValueAtTime(enhanced ? 0.55 : 0.4, now + 0.003);
    mirrorGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

    mirrorOsc.connect(mirrorGain);
    mirrorGain.connect(masterGain);
    mirrorOsc.start(now);
    mirrorOsc.stop(now + 0.028);

    // STAGE 2 (46ms): Second curtain close + mirror return crisp mechanical click
    const stage2Time = now + (enhanced ? 0.052 : 0.044);

    const curtain2Source = ctx.createBufferSource();
    curtain2Source.buffer = this.createNoiseBuffer(ctx, 0.024);

    const curtain2Filter = ctx.createBiquadFilter();
    curtain2Filter.type = 'bandpass';
    curtain2Filter.frequency.setValueAtTime(enhanced ? 3600 : 3950, stage2Time);
    curtain2Filter.Q.setValueAtTime(2.4, stage2Time);

    const curtain2Gain = ctx.createGain();
    curtain2Gain.gain.setValueAtTime(0.001, stage2Time);
    curtain2Gain.gain.exponentialRampToValueAtTime(0.82, stage2Time + 0.002);
    curtain2Gain.gain.exponentialRampToValueAtTime(0.001, stage2Time + 0.02);

    curtain2Source.connect(curtain2Filter);
    curtain2Filter.connect(curtain2Gain);
    curtain2Gain.connect(masterGain);
    curtain2Source.start(stage2Time);
    curtain2Source.stop(stage2Time + 0.024);

    // Subtle mechanical spring settle
    const returnOsc = ctx.createOscillator();
    returnOsc.type = 'sine';
    returnOsc.frequency.setValueAtTime(125, stage2Time);
    returnOsc.frequency.exponentialRampToValueAtTime(46, stage2Time + 0.02);

    const returnGain = ctx.createGain();
    returnGain.gain.setValueAtTime(0.001, stage2Time);
    returnGain.gain.exponentialRampToValueAtTime(enhanced ? 0.34 : 0.24, stage2Time + 0.0025);
    returnGain.gain.exponentialRampToValueAtTime(0.001, stage2Time + 0.024);

    returnOsc.connect(returnGain);
    returnGain.connect(masterGain);
    returnOsc.start(stage2Time);
    returnOsc.stop(stage2Time + 0.026);
  }

  public play(options: { enabled: boolean; enhanced?: boolean }): void {
    if (!options.enabled) return;

    const nowMs = performance.now();
    if (nowMs - this.lastPlayedAt < MIN_SHUTTER_INTERVAL_MS) {
      return;
    }
    this.lastPlayedAt = nowMs;

    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    // Kick off one-time non-blocking check for optional studio audio asset
    if (!this.assetChecked) {
      void this.tryLoadCustomAsset(ctx);
    }

    if (this.customBuffer) {
      try {
        const source = ctx.createBufferSource();
        source.buffer = this.customBuffer;
        const gain = ctx.createGain();
        gain.gain.value = options.enhanced ? 0.48 : 0.34;
        source.connect(gain);
        gain.connect(ctx.destination);
        source.start(0);
        return;
      } catch {
        // Fall through to mechanical synthesizer
      }
    }

    this.synthesizeMechanicalShutter(ctx, Boolean(options.enhanced));
  }
}

export const dslrShutterAudio = new DslrShutterAudioEngine();
