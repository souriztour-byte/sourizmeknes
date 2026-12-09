/* The S-curve road through the olive hills.
   ROAD_CURVES is shared with the scroll code so the truck follows the same line.
   Coordinates are in a 1000 x 1000 box stretched to the screen. */
export const ROAD_CURVES: [number, number][][] = [
  [[880, 200], [350, 40], [20, 380], [330, 520]],
  [[330, 520], [640, 660], [960, 780], [520, 930]],
];

const [a, b] = ROAD_CURVES;
const ROAD_D = `M1120 175 L${a[0].join(" ")} C${a[1].join(" ")} ${a[2].join(" ")} ${a[3].join(" ")} C${b[1].join(" ")} ${b[2].join(" ")} ${b[3].join(" ")} L380 1120`;

export function RoadPath({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none">
      <path d={ROAD_D} stroke="#8C6B4A" strokeWidth="70" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity=".35" />
      <path d={ROAD_D} stroke="#D9BE93" strokeWidth="58" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={ROAD_D} stroke="#FBF5EA" strokeWidth="3" strokeDasharray="16 18" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Olive({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 v-22" stroke="#5A3B2A" strokeWidth="4" />
      <ellipse cx="-10" cy="-30" rx="16" ry="12" fill="#6E7C3F" />
      <ellipse cx="10" cy="-34" rx="18" ry="13" fill="#7D8A4C" />
      <ellipse cx="0" cy="-44" rx="14" ry="11" fill="#8C9A58" />
    </g>
  );
}

const TREES: [number, number, number][] = [
  [90, 560, 1.1], [210, 610, 0.9], [330, 540, 0.8], [520, 600, 1], [690, 560, 0.9], [860, 620, 1.1], [1010, 570, 0.9], [1160, 610, 1], [1330, 560, 0.85],
  [60, 760, 1.4], [260, 800, 1.3], [470, 780, 1.2], [1000, 790, 1.4], [1220, 770, 1.3], [1400, 820, 1.2],
];

export function Hills({ className, layer }: { className?: string; layer: "far" | "near" }) {
  if (layer === "far") {
    return (
      <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <circle cx="1120" cy="250" r="70" fill="#F6D08A" opacity=".9" />
        {/* mountains on the horizon */}
        <path d="M0 470 L120 380 L200 430 L330 330 L430 420 L560 350 L660 440 L800 360 L900 430 L1040 340 L1160 430 L1300 370 L1440 440 V900 H0Z" fill="#C9A57E" opacity=".45" />
        <path d="M0 520 C200 430 360 470 520 440 S860 380 1040 430 S1300 400 1440 440 V900 H0Z" fill="#B9B27A" opacity=".55" />
        <path d="M0 600 C240 520 420 590 640 540 S1020 500 1200 560 S1380 540 1440 560 V900 H0Z" fill="#9AA062" opacity=".75" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path d="M0 660 C260 600 460 680 720 630 S1180 600 1440 650 V900 H0Z" fill="#7D8A4C" />
      <path d="M0 760 C300 720 520 790 820 740 S1240 730 1440 770 V900 H0Z" fill="#5B6634" />
      {TREES.map(([x, y, s], i) => (
        <Olive key={i} x={x} y={y} s={s} />
      ))}
    </svg>
  );
}
