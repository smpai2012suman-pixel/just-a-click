import { useEffect, useRef, useState } from 'react';
import { useWelcomeAudio } from '../context/AudioContext';
import { dslrShutterAudio } from '../utils/shutterAudio';

interface ShutterBurst {
  id: number;
  x: number;
  y: number;
  enhanced: boolean;
}

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input[type="submit"], input[type="button"], select, summary, [data-dslr-cta="true"]';

const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="date"]), textarea';

function isEnhancedCtaTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;

  if (target.closest('[data-dslr-cta="true"]')) {
    return true;
  }

  const interactive = target.closest('a, button');
  if (!interactive) return false;

  if (interactive instanceof HTMLAnchorElement) {
    const href = interactive.getAttribute('href') || '';
    if (
      href.includes('wa.me') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:') ||
      href === '/portfolio' ||
      href === '/films' ||
      href === '/contact' ||
      href === '/packages'
    ) {
      return true;
    }
  }

  if (
    interactive instanceof HTMLButtonElement &&
    interactive.type === 'submit'
  ) {
    return true;
  }

  return false;
}

export function DslrCameraCursor() {
  const { soundEnabled } = useWelcomeAudio();
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const [bursts, setBursts] = useState<ShutterBurst[]>([]);
  const [viewportFlash, setViewportFlash] = useState<{
    id: number;
    enhanced: boolean;
  } | null>(null);
  const [cursorSupported, setCursorSupported] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -120, y: -120, targetX: -120, targetY: -120 });
  const visibleRef = useRef(false);
  const hoveringClickableRef = useRef(false);
  const hoveringTextRef = useRef(false);
  const pressingRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const burstIdRef = useRef(0);
  const lastBurstTimeRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const coarseMedia = window.matchMedia('(pointer: coarse)');
    const hoverNoneMedia = window.matchMedia('(hover: none)');
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = reducedMedia.matches;

    const evaluateSupport = () => {
      const isTouchOnly = coarseMedia.matches || hoverNoneMedia.matches;
      setCursorSupported(!isTouchOnly);
      if (isTouchOnly) {
        document.documentElement.classList.remove('dslr-cursor-active');
      }
    };

    evaluateSupport();

    const handleReducedChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };

    coarseMedia.addEventListener?.('change', evaluateSupport);
    hoverNoneMedia.addEventListener?.('change', evaluateSupport);
    reducedMedia.addEventListener?.('change', handleReducedChange);

    // Disable custom cursor immediately if touch interaction occurs
    const handleTouchStart = () => {
      setCursorSupported(false);
      document.documentElement.classList.remove('dslr-cursor-active');
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      document.documentElement.classList.remove('dslr-cursor-active');
      coarseMedia.removeEventListener?.('change', evaluateSupport);
      hoverNoneMedia.removeEventListener?.('change', evaluateSupport);
      reducedMedia.removeEventListener?.('change', handleReducedChange);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  // High-frequency pointer tracking & smooth RAF transform loop (zero React re-renders)
  useEffect(() => {
    if (!cursorSupported) return;

    let rafId = 0;
    let currentTilt = 0;

    const applyCursorClasses = () => {
      const el = cursorRef.current;
      if (!el) return;
      el.classList.toggle('is-visible', visibleRef.current);
      el.classList.toggle('is-focusing', hoveringClickableRef.current);
      el.classList.toggle('is-text-field', hoveringTextRef.current);
      el.classList.toggle('is-shutter-pressed', pressingRef.current);
    };

    const tick = () => {
      const el = cursorRef.current;
      if (el) {
        const pos = posRef.current;
        const lerpFactor = reducedMotionRef.current ? 1 : 0.32;
        const dx = pos.targetX - pos.x;
        const dy = pos.targetY - pos.y;

        pos.x += dx * lerpFactor;
        pos.y += dy * lerpFactor;

        const targetTilt = reducedMotionRef.current
          ? 0
          : Math.max(-13, Math.min(13, dx * 0.42));
        currentTilt += (targetTilt - currentTilt) * 0.22;

        const pressScale = pressingRef.current ? 0.9 : 1;
        const pressTilt = pressingRef.current ? -4 : 0;

        el.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(
          2
        )}px, 0) rotate(${(currentTilt + pressTilt).toFixed(2)}deg) scale(${pressScale})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const pos = posRef.current;
      if (!visibleRef.current) {
        pos.x = e.clientX;
        pos.y = e.clientY;
        visibleRef.current = true;
        document.documentElement.classList.add('dslr-cursor-active');
      }
      pos.targetX = e.clientX;
      pos.targetY = e.clientY;

      const target = e.target instanceof Element ? e.target : null;
      const isText = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      const isClickable = !isText && Boolean(target?.closest(CLICKABLE_SELECTOR));

      hoveringTextRef.current = isText;
      hoveringClickableRef.current = isClickable;
      applyCursorClasses();
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      hoveringClickableRef.current = false;
      hoveringTextRef.current = false;
      document.documentElement.classList.remove('dslr-cursor-active');
      applyCursorClasses();
    };

    const handleMouseDown = () => {
      pressingRef.current = true;
      applyCursorClasses();
    };

    const handleMouseUp = () => {
      pressingRef.current = false;
      applyCursorClasses();
    };

    // Restore standard cursor focus when keyboard user tabs through controls
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        visibleRef.current = false;
        document.documentElement.classList.remove('dslr-cursor-active');
        applyCursorClasses();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('dslr-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cursorSupported]);

  // Global synchronized shutter flash, aperture animation & mechanical shutter sound
  useEffect(() => {
    const cleanupTimers = new Set<number>();

    const handlePointerClick = (e: MouseEvent) => {
      // Skip keyboard-synthesized clicks at (0,0) so keyboard navigation stays quiet/clean
      if (e.detail === 0 && e.clientX === 0 && e.clientY === 0) {
        return;
      }

      const target = e.target instanceof Element ? e.target : null;
      // Avoid distracting shutter noise when typing inside text fields or triggering the double-door entrance
      if (
        target?.closest(TEXT_INPUT_SELECTOR) ||
        target?.closest('[data-dslr-skip-shutter="true"]')
      ) {
        return;
      }

      const now = performance.now();
      // Prevent distracting repeated flashes on rapid spam clicks
      if (now - lastBurstTimeRef.current < 140) {
        return;
      }
      lastBurstTimeRef.current = now;

      const enhanced = isEnhancedCtaTarget(e.target);

      // Play authentic mechanical DSLR shutter sound (checks soundEnabled & browser autoplay rules)
      dslrShutterAudio.play({
        enabled: soundEnabledRef.current,
        enhanced,
      });

      const id = ++burstIdRef.current;
      const burst: ShutterBurst = {
        id,
        x: e.clientX,
        y: e.clientY,
        enhanced,
      };

      setBursts((prev) => [...prev.slice(-3), burst]);

      // Subtle brief camera flash veil (100-180ms), skipped under reduced-motion
      if (!reducedMotionRef.current) {
        setViewportFlash({ id, enhanced });
        const flashTimer = window.setTimeout(() => {
          setViewportFlash((current) => (current?.id === id ? null : current));
          cleanupTimers.delete(flashTimer);
        }, enhanced ? 175 : 135);
        cleanupTimers.add(flashTimer);
      }

      const burstTimer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
        cleanupTimers.delete(burstTimer);
      }, enhanced ? 520 : 420);
      cleanupTimers.add(burstTimer);
    };

    window.addEventListener('click', handlePointerClick, { capture: true, passive: true });
    return () => {
      window.removeEventListener('click', handlePointerClick, { capture: true });
      cleanupTimers.forEach((timerId) => window.clearTimeout(timerId));
      cleanupTimers.clear();
    };
  }, []);

  return (
    <>
      {/* Brief Full-Frame Subtle Camera Flash Veil (135ms-175ms) */}
      {viewportFlash && (
        <div
          key={viewportFlash.id}
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-[9996] ${
            viewportFlash.enhanced
              ? 'dslr-viewport-flash-enhanced'
              : 'dslr-viewport-flash'
          }`}
        />
      )}

      {/* Click-Point Shutter Burst, Aperture Iris & Photographic Sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9997] overflow-hidden"
      >
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{
              transform: `translate3d(${burst.x}px, ${burst.y}px, 0)`,
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            {/* Quick Bright White Point Flash (120-165ms) */}
            <span
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
                burst.enhanced ? 'dslr-point-flash-enhanced' : 'dslr-point-flash'
              }`}
            />

            {/* Expanding Circular Lens Flash Ring & Soft Glow */}
            <span
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
                burst.enhanced ? 'dslr-lens-ring-enhanced' : 'dslr-lens-ring'
              }`}
            />

            {/* Enhanced Secondary Golden Optical Flare Ring on Key CTAs */}
            {burst.enhanced && (
              <>
                <span className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full dslr-cta-gold-ring" />
                <svg
                  viewBox="0 0 64 64"
                  className="absolute -translate-x-1/2 -translate-y-1/2 h-16 w-16 dslr-viewfinder-lock"
                  fill="none"
                >
                  <path
                    d="M8 20V8H20M44 8H56V20M56 44V56H44M20 56H8V44"
                    stroke="#D6B77A"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </>
            )}

            {/* Quick Mechanical Aperture Blades Closing & Opening */}
            <svg
              viewBox="0 0 48 48"
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                burst.enhanced ? 'h-12 w-12' : 'h-9 w-9'
              } dslr-aperture-snap`}
              fill="none"
            >
              <circle
                cx="24"
                cy="24"
                r="17"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1.1"
              />
              <g stroke="#D6B77A" strokeWidth="1.15" strokeLinecap="round" opacity="0.9">
                <line x1="24" y1="7" x2="31" y2="19" />
                <line x1="38.7" y1="15.5" x2="31" y2="27" />
                <line x1="38.7" y1="32.5" x2="24" y2="33" />
                <line x1="24" y1="41" x2="17" y2="29" />
                <line x1="9.3" y1="32.5" x2="17" y2="21" />
                <line x1="9.3" y1="15.5" x2="24" y2="15" />
              </g>
            </svg>

            {/* Tiny Photographic 4-Point Sparkles Around Click Point */}
            <svg
              viewBox="0 0 80 80"
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                burst.enhanced ? 'h-24 w-24' : 'h-20 w-20'
              } dslr-sparkles-burst`}
              fill="none"
            >
              {/* Top-right sparkle */}
              <path
                d="M58 18 L59.4 21.6 L63 23 L59.4 24.4 L58 28 L56.6 24.4 L53 23 L56.6 21.6 Z"
                fill="#FFFFFF"
              />
              {/* Bottom-left sparkle */}
              <path
                d="M22 52 L23.1 54.9 L26 56 L23.1 57.1 L22 60 L20.9 57.1 L18 56 L20.9 54.9 Z"
                fill="#D6B77A"
              />
              {/* Top-left pinpoint glint */}
              <path
                d="M23 20 L23.9 22.1 L26 23 L23.9 23.9 L23 26 L22.1 23.9 L20 23 L22.1 22.1 Z"
                fill="#F8F5EF"
              />
              {/* Bottom-right glint */}
              <path
                d="M57 54 L57.9 56.1 L60 57 L57.9 57.9 L57 60 L56.1 57.9 L54 57 L56.1 56.1 Z"
                fill="#FFFFFF"
              />
              {burst.enhanced && (
                <>
                  <path
                    d="M40 7 L41.1 10.2 L44.2 11.2 L41.1 12.2 L40 15.4 L38.9 12.2 L35.8 11.2 L38.9 10.2 Z"
                    fill="#D6B77A"
                  />
                  <path
                    d="M68 40 L69 42.2 L71.2 43.2 L69 44.2 L68 46.4 L67 44.2 L64.8 43.2 L67 42.2 Z"
                    fill="#FFFFFF"
                  />
                </>
              )}
            </svg>
          </div>
        ))}
      </div>

      {/* Miniature 3D-Inspired Professional DSLR Camera Custom Mouse Cursor (Desktop Only) */}
      {cursorSupported && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="dslr-custom-cursor pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
        >
          <div className="dslr-cursor-inner relative -translate-x-[4px] -translate-y-[4px]">
            {/* Precision Champagne-Gold Pointer Pip at exact (0,0) click point */}
            <span className="absolute top-[2px] left-[2px] h-[4px] w-[4px] rounded-full bg-[#D6B77A] shadow-[0_0_6px_rgba(214,183,122,0.9)]" />

            {/* Miniature 3D-Shaded Black Professional DSLR Camera SVG */}
            <svg
              width="34"
              height="28"
              viewBox="0 0 44 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="dslr-camera-svg translate-x-[4px] translate-y-[4px] drop-shadow-[0_6px_12px_rgba(0,0,0,0.72)]"
            >
              <defs>
                {/* Magnesium-alloy matte black body 3D shading */}
                <linearGradient id="dslrBodyGrad" x1="4" y1="6" x2="40" y2="33" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#353538" />
                  <stop offset="28%" stopColor="#1B1B1E" />
                  <stop offset="72%" stopColor="#101012" />
                  <stop offset="100%" stopColor="#070708" />
                </linearGradient>

                {/* Pentaprism top sheen */}
                <linearGradient id="dslrPrismGrad" x1="15" y1="3" x2="31" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4A4A50" />
                  <stop offset="45%" stopColor="#1E1E22" />
                  <stop offset="100%" stopColor="#0D0D0F" />
                </linearGradient>

                {/* Outer metallic lens barrel */}
                <linearGradient id="dslrLensBarrel" x1="14" y1="11" x2="32" y2="30" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#52525A" />
                  <stop offset="45%" stopColor="#18181B" />
                  <stop offset="100%" stopColor="#080809" />
                </linearGradient>

                {/* Optical multi-coated lens glass */}
                <radialGradient id="dslrLensGlass" cx="42%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#3D4C66" />
                  <stop offset="35%" stopColor="#161D2C" />
                  <stop offset="75%" stopColor="#0A0D14" />
                  <stop offset="100%" stopColor="#040507" />
                </radialGradient>

                {/* Luxury champagne gold accent */}
                <linearGradient id="dslrGoldRing" x1="14" y1="12" x2="32" y2="29" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F1DCAC" />
                  <stop offset="50%" stopColor="#D6B77A" />
                  <stop offset="100%" stopColor="#8F7441" />
                </linearGradient>
              </defs>

              {/* Mode Dial (Left shoulder) */}
              <rect x="7" y="6.8" width="5.2" height="2.6" rx="0.9" fill="#2A2A2E" stroke="#4A4A52" strokeWidth="0.5" />

              {/* Shutter Release Button (Right shoulder — depresses on click) */}
              <rect
                className="dslr-shutter-btn"
                x="32.2"
                y="6.2"
                width="4.4"
                height="2.8"
                rx="1.1"
                fill="url(#dslrGoldRing)"
              />

              {/* Pentaprism Viewfinder Hump */}
              <path
                d="M15.2 9.5 L17.6 4.4 C18.1 3.6 18.8 3.2 19.7 3.2 H26.3 C27.2 3.2 27.9 3.6 28.4 4.4 L30.8 9.5 Z"
                fill="url(#dslrPrismGrad)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.65"
              />
              {/* Metallic Hot-Shoe Rail */}
              <rect x="20.4" y="4.3" width="5.2" height="1.2" rx="0.4" fill="#9E9EA8" opacity="0.85" />

              {/* Main Camera Chassis */}
              <rect
                x="3.5"
                y="9"
                width="37"
                height="23.5"
                rx="3.6"
                fill="url(#dslrBodyGrad)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="0.75"
              />

              {/* Ergonomic Textured Right Grip Highlight */}
              <path
                d="M34.2 10.2 C37.2 10.2 39.4 11.4 39.4 14 V28.5 C39.4 30.2 37.8 31.4 35.6 31.4 H33.8 V10.2 Z"
                fill="#141417"
                stroke="rgba(214,183,122,0.28)"
                strokeWidth="0.5"
              />
              {/* Subtle red/gold professional grip stripe */}
              <path
                d="M34.2 12.8 Q35.6 15.2 34.4 17.5"
                stroke="#D6B77A"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Top specular metallic edge highlight */}
              <line
                x1="6.5"
                y1="9.9"
                x2="37.5"
                y2="9.9"
                stroke="rgba(255,255,255,0.26)"
                strokeWidth="0.6"
              />

              {/* Tiny AF Assist Lamp */}
              <circle cx="9.6" cy="14.2" r="1.15" fill="#F4E4BE" opacity="0.88" />

              {/* Hover Autofocus Corner Brackets (Tighten on clickable elements) */}
              <g className="dslr-focus-brackets" stroke="#D6B77A" strokeWidth="1" strokeLinecap="square">
                <path d="M12.2 14.4 V11.6 H15" />
                <path d="M31 11.6 H33.8 V14.4" />
                <path d="M33.8 27.6 V30.4 H31" />
                <path d="M15 30.4 H12.2 V27.6" />
              </g>

              {/* 3D Lens Assembly Group (Rotates/Focuses subtly on hover) */}
              <g className="dslr-lens-group">
                {/* Outer Lens Housing */}
                <circle
                  cx="23"
                  cy="21"
                  r="9.4"
                  fill="url(#dslrLensBarrel)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="0.7"
                />

                {/* Luxury Champagne-Gold Signature Lens Ring */}
                <circle
                  cx="23"
                  cy="21"
                  r="7.7"
                  fill="none"
                  stroke="url(#dslrGoldRing)"
                  strokeWidth="1.05"
                  strokeDasharray="36 4.5"
                />

                {/* Inner Lens Barrel Rim */}
                <circle
                  cx="23"
                  cy="21"
                  r="6.2"
                  fill="#0B0B0E"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.55"
                />

                {/* Optical Multi-Coated Glass Element */}
                <circle cx="23" cy="21" r="5.1" fill="url(#dslrLensGlass)" />

                {/* Subtle Inner Aperture Core */}
                <circle
                  cx="23"
                  cy="21"
                  r="2.4"
                  fill="#050608"
                  stroke="rgba(214,183,122,0.4)"
                  strokeWidth="0.45"
                />

                {/* Crisp Glass Optical Reflection Glints */}
                <path
                  d="M19.8 18.6 A4.2 4.2 0 0 1 24.4 16.9"
                  stroke="rgba(255,255,255,0.72)"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <circle cx="25.2" cy="23.4" r="0.85" fill="rgba(214,183,122,0.65)" />
              </g>
            </svg>
          </div>
        </div>
      )}
    </>
  );
}
