# Studio Audio Assets

Place optional recorded or licensed studio audio files in this folder:

## 1. Welcome Voice Narration (Optional)
- `welcome-en.mp3` — Natural Indian English studio welcome narration
- `welcome-bn.mp3` — Natural Bengali studio welcome narration

By default, the website uses a working Web Speech API narration engine with Indian English (`en-IN`) and Bengali (`bn-IN`) voice selection, accessible live transcripts, and subtle Web Audio studio harmonics.

## 2. DSLR Mechanical Shutter Sound (Optional)
- `dslr-shutter.mp3` — Short (~120–250ms), licensed professional DSLR shutter click audio file (MP3, 44.1kHz/48kHz, normalized to -6dB).

**How it works:**
- By default, the website uses an authentic two-stage procedural Web Audio API mechanical DSLR shutter sound (`src/utils/shutterAudio.ts`) simulating mirror flip + first curtain release followed by second curtain close.
- If you drop a licensed `dslr-shutter.mp3` file into `/src/assets/audio/dslr-shutter.mp3`, the engine will automatically load and play your studio recording instead—with no code changes required.
- Both the Welcome Voice and DSLR Shutter sound respect the website's visible Sound ON/OFF control and browser autoplay policies.
