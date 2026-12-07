import { useEffect, useState } from 'react';
import { STUDIO_MEDIA } from '../data/media';

const LOADER_SESSION_KEY = 'jac_camera_loader_seen';

/**
 * Luxury Cinematic Camera Aperture Loading Screen
 *
 * Appears only once per initial site visit while essential resources (document,
 * fonts, and hero photography) initialize, with a short hard ceiling so visitors
 * are never delayed. Smoothly transitions into the existing double-door entrance.
 */
export function CinematicCameraLoader() {
  const [phase, setPhase] = useState<'loading' | 'flashing' | 'exiting' | 'done'>(() => {
    try {
      if (window.location.hash === '#digital-card') return 'done';
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return 'done';
      }
      if (window.sessionStorage.getItem(LOADER_SESSION_KEY) === 'true') {
        return 'done';
      }
      return 'loading';
    } catch {
      return 'done';
    }
  });

  useEffect(() => {
    if (phase === 'done') return;

    let cancelled = false;
    const startTime = performance.now();
    const minBeatMs = 760;
    const maxWaitMs = 1500;

    let flashTimer: number | undefined;
    let exitTimer: number | undefined;
    let doneTimer: number | undefined;
    let fallbackTimer: number | undefined;

    const triggerFinish = () => {
      if (cancelled) return;
      cancelled = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);

      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minBeatMs - elapsed);

      flashTimer = window.setTimeout(() => {
        setPhase('flashing');

        exitTimer = window.setTimeout(() => {
          setPhase('exiting');

          doneTimer = window.setTimeout(() => {
            try {
              window.sessionStorage.setItem(LOADER_SESSION_KEY, 'true');
            } catch {
              // Ignore storage restrictions
            }
            setPhase('done');
          }, 360);
        }, 160);
      }, remaining);
    };

    // Wait for essential resources (document load + fonts + hero image preload)
    const docReady = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', () => resolve(), { once: true });
      }
    });

    const fontsReady =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const heroPreload = new Promise<void>((resolve) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = STUDIO_MEDIA.heroWedding;
    });

    Promise.all([docReady, fontsReady, heroPreload]).then(triggerFinish);
    fallbackTimer = window.setTimeout(triggerFinish, maxWaitMs);

    return () => {
      cancelled = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (flashTimer) window.clearTimeout(flashTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading JUST A CLICK Photography & Wedding Studio"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-[#0D0D0D] transition-opacity duration-350 ease-out ${
        phase === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#D6B77A]/10 blur-[110px]"
      />

      {/* Horizontal Champagne-Gold Light Beam Sweeping Across Screen */}
      <div
        aria-hidden="true"
        className="camera-loader-beam pointer-events-none absolute inset-y-0 left-0 w-1/3"
      />

      {/* Precision Viewfinder Frame Corner Marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-12 border border-[#D6B77A]/10"
      >
        <span className="absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-[#D6B77A]/65" />
        <span className="absolute -top-px -right-px h-5 w-5 border-t-2 border-r-2 border-[#D6B77A]/65" />
        <span className="absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-[#D6B77A]/65" />
        <span className="absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-[#D6B77A]/65" />
      </div>

      {/* Camera Lens & Aperture Mechanical Graphic */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer Precision Lens Barrel */}
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="#D6B77A"
              strokeOpacity="0.32"
              strokeWidth="1"
            />
            <circle
              cx="60"
              cy="60"
              r="47"
              stroke="#E6CB96"
              strokeOpacity="0.72"
              strokeWidth="1.4"
              strokeDasharray="6 4"
              className="camera-loader-outer-ring"
            />
            <circle
              cx="60"
              cy="60"
              r="38"
              fill="#121212"
              stroke="#D6B77A"
              strokeWidth="1.2"
            />

            {/* Animated 8-Blade Camera Aperture */}
            <g className="camera-loader-blades">
              <path d="M60 26 L75 49 L49 44 Z" fill="#1C1A16" stroke="#D6B77A" strokeWidth="1" />
              <path d="M84 36 L76 62 L66 40 Z" fill="#181613" stroke="#D6B77A" strokeWidth="1" />
              <path d="M94 60 L71 75 L76 49 Z" fill="#1C1A16" stroke="#D6B77A" strokeWidth="1" />
              <path d="M84 84 L58 76 L80 66 Z" fill="#181613" stroke="#D6B77A" strokeWidth="1" />
              <path d="M60 94 L45 71 L71 76 Z" fill="#1C1A16" stroke="#D6B77A" strokeWidth="1" />
              <path d="M36 84 L44 58 L54 80 Z" fill="#181613" stroke="#D6B77A" strokeWidth="1" />
              <path d="M26 60 L49 45 L44 71 Z" fill="#1C1A16" stroke="#D6B77A" strokeWidth="1" />
              <path d="M36 36 L62 44 L40 54 Z" fill="#181613" stroke="#D6B77A" strokeWidth="1" />
            </g>

            {/* Center Optical Core */}
            <circle
              cx="60"
              cy="60"
              r="11"
              fill="#090909"
              stroke="#E6CB96"
              strokeWidth="1.1"
            />
            <circle cx="56.5" cy="56.5" r="2.2" fill="#F8F5EF" fillOpacity="0.85" />
          </svg>
        </div>

        <p className="mt-6 font-serif-luxury text-lg sm:text-xl tracking-[0.28em] text-[#F8F5EF] uppercase">
          JUST A CLICK
        </p>
        <p className="mt-1.5 text-[10px] font-medium tracking-[0.34em] text-[#D6B77A]/85 uppercase">
          Photography &amp; Wedding Studio
        </p>
      </div>

      {/* Brief Crisp Photographic Shutter Flash Upon Completion */}
      {phase === 'flashing' && (
        <div
          aria-hidden="true"
          className="camera-loader-shutter-flash pointer-events-none absolute inset-0 z-20"
        />
      )}
    </div>
  );
}
