/* Tanger Med at night: cranes, containers, a ferry and the Strait, in fine line art. */
const STARS = [
  [80, 60], [190, 120], [260, 40], [410, 90], [520, 30], [640, 110], [760, 50], [880, 100], [990, 40], [1100, 120], [1160, 70], [330, 160], [720, 170], [1040, 180], [150, 200],
];

function Crane({ x, flip = false }: { x: number; flip?: boolean }) {
  const d = flip ? -1 : 1;
  return (
    <g>
      {/* legs */}
      <path d={`M${x} 470 V250 M${x + 70} 470 V250 M${x} 330 H${x + 70} M${x} 250 H${x + 70} M${x} 330 L${x + 70} 250 M${x + 70} 330 L${x} 250`} />
      {/* boom */}
      <path d={`M${x - 20 * d} 240 H${x + (flip ? -150 : 220)} M${x - 20 * d} 228 H${x + (flip ? -150 : 220)}`} />
      <path d={`M${x + 35} 250 V170 M${x + 35} 170 L${x + (flip ? -150 : 220)} 228 M${x + 35} 170 L${x - 30 * d} 228`} />
      {/* cabin + hoist */}
      <rect x={x + (flip ? -110 : 150)} y="240" width="26" height="16" />
      <path d={`M${x + (flip ? -97 : 163)} 256 V320 M${x + (flip ? -109 : 151)} 320 h24 v12 h-24 z`} />
    </g>
  );
}

export default function Port({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.4">
      <g fill="currentColor" stroke="none" opacity=".8">
        {STARS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1.3} />
        ))}
      </g>
      {/* moon */}
      <path d="M980 150 a34 34 0 1 0 30 52 a28 28 0 1 1 -30 -52 z" fill="currentColor" stroke="none" opacity=".85" />
      {/* far coast of Spain across the Strait */}
      <path d="M0 400 C120 380 220 390 340 372 S560 360 700 376 S980 366 1200 380" opacity=".4" />
      {/* sea */}
      <path d="M0 430 H1200" opacity=".7" />
      <g opacity=".35">
        <path d="M40 448 q20 -6 40 0 t40 0 M300 456 q20 -6 40 0 t40 0 M620 446 q20 -6 40 0 t40 0 M900 458 q20 -6 40 0 t40 0" />
      </g>
      {/* ferry on the Strait */}
      <g>
        <path d="M760 430 L780 404 H1010 L1040 430 Z" />
        <path d="M800 404 V386 H980 V404 M830 386 V372 H940 V386" />
        <path d="M900 372 V356 h18 v16" />
        <g opacity=".7">
          {[812, 836, 860, 884, 908, 932, 956].map((x) => (
            <rect key={x} x={x} y="392" width="12" height="7" />
          ))}
        </g>
      </g>
      {/* lighthouse */}
      <path d="M1120 430 V330 h24 V430 M1114 330 h36 l-6 -14 h-24 z M1124 316 v-12 h16 v12" />
      {/* cranes */}
      <Crane x={120} />
      <Crane x={520} flip />
      {/* quay */}
      <path d="M0 470 H1200" strokeWidth="2" />
      {/* container stacks */}
      <g>
        {[
          [260, 440, 3], [380, 440, 2], [620, 440, 3], [740, 440, 1],
        ].map(([x, y, rows]) => (
          <g key={x}>
            {Array.from({ length: rows }).map((_, r) => (
              <g key={r}>
                <rect x={x} y={y - r * 30 + 0} width="110" height="30" />
                <path d={`M${x + 12} ${y - r * 30 + 4} v22 M${x + 24} ${y - r * 30 + 4} v22 M${x + 36} ${y - r * 30 + 4} v22 M${x + 48} ${y - r * 30 + 4} v22 M${x + 60} ${y - r * 30 + 4} v22 M${x + 72} ${y - r * 30 + 4} v22 M${x + 84} ${y - r * 30 + 4} v22 M${x + 96} ${y - r * 30 + 4} v22`} opacity=".45" />
              </g>
            ))}
          </g>
        ))}
      </g>
      {/* quay lights */}
      <g>
        <path d="M60 470 V380 M56 380 h8 M900 470 V390 M896 390 h8" />
      </g>
      <g fill="#E7A955" stroke="none" opacity=".9">
        <circle cx="60" cy="384" r="4" />
        <circle cx="900" cy="394" r="4" />
        <circle cx="1132" cy="310" r="5" />
      </g>
    </svg>
  );
}
