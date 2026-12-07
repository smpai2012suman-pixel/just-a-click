/**
 * Lightweight inline SVG cartoon-style photographer mascot holding a DSLR camera
 * facing the visitor, styled in the studio's champagne-gold, warm-ivory, and deep
 * charcoal palette with a subtle occasional shutter-click & lens flash animation.
 */
export function PhotographerMascot() {
  return (
    <span
      className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#D6B77A]/40 bg-[#141311] shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 48"
        className="h-7 w-7 sm:h-8 sm:w-8 overflow-visible"
        fill="none"
      >
        {/* Subtle Gold Halo Behind Mascot */}
        <circle cx="24" cy="24" r="20" fill="#D6B77A" fillOpacity="0.06" />

        {/* Friendly Cartoon Photographer Head & Styled Hair */}
        <path
          d="M16 17.5 C16 10.8 20.2 8.2 24.4 8.2 C28.8 8.2 32 11 32 17.2 C30.5 14.5 27.6 13.4 24 13.4 C20.6 13.4 17.8 14.6 16 17.5 Z"
          fill="#22201D"
          stroke="#D6B77A"
          strokeWidth="0.9"
        />
        {/* Face */}
        <circle
          cx="24"
          cy="18.2"
          r="6.2"
          fill="#F8F5EF"
          stroke="#D6B77A"
          strokeWidth="0.9"
        />
        {/* Friendly Eyes & Warm Smile */}
        <circle cx="21.8" cy="17.5" r="0.85" fill="#171717" />
        <circle cx="26.2" cy="17.5" r="0.85" fill="#171717" />
        <path
          d="M22.2 20.1 Q24 21.6 25.8 20.1"
          stroke="#171717"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Tailored Studio Jacket Shoulders */}
        <path
          d="M12.5 39 C13 31.8 17.4 27.5 24 27.5 C30.6 27.5 35 31.8 35.5 39"
          fill="#171717"
          stroke="#D6B77A"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Camera Group (subtle shutter dip animation) */}
        <g className="jac-mascot-camera">
          {/* DSLR Pentaprism & Hot-Shoe Flash */}
          <path
            d="M20.5 24.6 L22 22.3 H26 L27.5 24.6 Z"
            fill="#1D1B18"
            stroke="#D6B77A"
            strokeWidth="0.9"
          />
          <rect
            x="22.8"
            y="21.3"
            width="2.4"
            height="1.2"
            rx="0.4"
            fill="#E6CB96"
          />

          {/* Shutter Release Button */}
          <rect
            x="17.5"
            y="23.5"
            width="2.2"
            height="1.3"
            rx="0.5"
            fill="#D6B77A"
          />

          {/* DSLR Camera Body */}
          <rect
            x="14.5"
            y="24.6"
            width="19"
            height="11.2"
            rx="2.4"
            fill="#101010"
            stroke="#D6B77A"
            strokeWidth="1.2"
          />

          {/* Left & Right Holding Hands */}
          <circle
            cx="14.2"
            cy="30.8"
            r="2.1"
            fill="#F8F5EF"
            stroke="#D6B77A"
            strokeWidth="0.8"
          />
          <circle
            cx="33.8"
            cy="30.8"
            r="2.1"
            fill="#F8F5EF"
            stroke="#D6B77A"
            strokeWidth="0.8"
          />

          {/* Pro Lens Outer Barrel & Champagne Gold Ring */}
          <circle
            cx="24"
            cy="30.2"
            r="4.7"
            fill="#171717"
            stroke="#E6CB96"
            strokeWidth="1.2"
          />
          <circle
            cx="24"
            cy="30.2"
            r="2.7"
            fill="#090909"
            stroke="#D6B77A"
            strokeWidth="0.85"
          />
          {/* Lens Glass Glint */}
          <circle cx="22.9" cy="29.1" r="0.8" fill="#F8F5EF" fillOpacity="0.9" />

          {/* Periodic Subtle Lens Flash Starburst */}
          <g className="jac-mascot-flash">
            <circle cx="24" cy="30.2" r="7.5" fill="url(#mascotFlashGrad)" />
            <path
              d="M24 22.8 V37.6 M16.6 30.2 H31.4 M19 25.2 L29 35.2 M29 25.2 L19 35.2"
              stroke="#FFF8E2"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        </g>

        <defs>
          <radialGradient id="mascotFlashGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E6CB96" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D6B77A" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </span>
  );
}
