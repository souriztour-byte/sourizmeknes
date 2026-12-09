/* A small vintage tour 4x4, side view, facing right (LTR "forward"). */
export default function Jeep({ className, beam = false }: { className?: string; beam?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 240 140" overflow="visible" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="jeep-beam" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FFE2A8" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFE2A8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* headlight beam, only visible at night */}
      <polygon data-beam points="222,74 430,40 430,118" fill="url(#jeep-beam)" opacity={beam ? 1 : 0} />
      {/* ground shadow */}
      <ellipse cx="122" cy="131" rx="104" ry="7" fill="#000" opacity=".14" />
      {/* roof rack + luggage */}
      <rect x="44" y="12" width="100" height="5" rx="2" fill="#5A3B2A" />
      <rect x="54" y="0" width="34" height="12" rx="3" fill="#E7A955" />
      <rect x="92" y="3" width="26" height="9" rx="3" fill="#2B47C9" />
      <path d="M60 6h22M98 7h14" stroke="#FBF5EA" strokeWidth="1.5" opacity=".7" />
      {/* cabin */}
      <path d="M40 66 L46 22 Q47 17 52 17 L146 17 Q151 17 152 22 L160 66 Z" fill="#FBF5EA" stroke="#5A3B2A" strokeWidth="2" />
      <path d="M54 26 h40 v32 h-44 z" fill="#1B2858" />
      <path d="M102 26 h40 l6 32 h-46 z" fill="#1B2858" />
      <path d="M58 30 l12 0 -14 22z" fill="#FBF5EA" opacity=".25" />
      <path d="M106 30 l10 0 -12 20z" fill="#FBF5EA" opacity=".25" />
      {/* body */}
      <path d="M14 64 Q14 60 18 60 L168 60 L210 64 Q226 66 228 76 L230 98 Q230 104 224 104 L18 104 Q14 104 14 100 Z" fill="#C4613F" stroke="#5A3B2A" strokeWidth="2" />
      <path d="M16 80 H228" stroke="#A44C2E" strokeWidth="5" />
      <path d="M98 62 V102" stroke="#5A3B2A" strokeWidth="1.5" opacity=".6" />
      <rect x="82" y="68" width="10" height="3" rx="1.5" fill="#5A3B2A" />
      {/* bumper + headlight + tail light */}
      <rect x="220" y="96" width="16" height="8" rx="2" fill="#5A3B2A" />
      <circle cx="220" cy="72" r="6" fill="#FFE2A8" stroke="#5A3B2A" strokeWidth="2" />
      <rect x="12" y="66" width="5" height="9" rx="1" fill="#E2483B" />
      {/* spare wheel on the back */}
      <circle cx="10" cy="82" r="15" fill="#2A1E17" />
      <circle cx="10" cy="82" r="7" fill="#E7A955" />
      {/* wheels */}
      <g data-wheel>
        <circle cx="62" cy="108" r="22" fill="#2A1E17" />
        <circle cx="62" cy="108" r="11" fill="#E9D6B8" />
        <path d="M62 97 V119 M51 108 H73" stroke="#5A3B2A" strokeWidth="3" />
      </g>
      <g data-wheel>
        <circle cx="184" cy="108" r="22" fill="#2A1E17" />
        <circle cx="184" cy="108" r="11" fill="#E9D6B8" />
        <path d="M184 97 V119 M173 108 H195" stroke="#5A3B2A" strokeWidth="3" />
      </g>
    </svg>
  );
}
