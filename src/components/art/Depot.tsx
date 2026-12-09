/* The Souriz Meknès agency and depot in Meknès, drawn as fine line art.
   Ground line at y=452 of 470 (the scroll code parks the truck on it). */
function Crenels({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const out = [];
  for (let x = x1 + 4; x + 12 <= x2; x += 22) {
    out.push(<path key={x} d={`M${x} ${y} v-10 h12 v10`} />);
  }
  return <>{out}</>;
}

function Diamonds({ x1, x2, y, size = 8 }: { x1: number; x2: number; y: number; size?: number }) {
  const out = [];
  for (let x = x1; x + size * 2 <= x2 + 0.1; x += size * 2) {
    out.push(<path key={x} d={`M${x} ${y} l${size} -${size} l${size} ${size} l-${size} ${size} z`} />);
  }
  return <>{out}</>;
}

export default function Depot({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 470" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      {/* Meknès in the distance: hills and a minaret */}
      <g opacity=".35">
        <path d="M0 330 C120 300 200 320 300 300 S520 290 640 305 S760 300 800 310" />
        <path d="M708 300 V196 h30 V300 M704 196 h38 v-8 h-38 z M714 188 v-18 h18 v18 M723 170 v-12" />
      </g>
      {/* ground */}
      <path d="M0 452 H800" strokeWidth="2" />
      {/* palm tree */}
      <g>
        <path d="M86 452 C90 400 92 360 100 300" strokeWidth="2" />
        <path d="M100 300 c-30 -10 -52 0 -64 16 M100 300 c-26 -24 -50 -24 -66 -14 M100 300 c-4 -30 10 -46 26 -52 M100 300 c26 -18 52 -14 66 2 M100 300 c30 4 46 20 50 40" />
        <path d="M89 420 l-6 4 M91 390 l-6 4 M94 360 l-6 4 M97 330 l-6 4" opacity=".6" />
      </g>
      {/* main depot */}
      <rect x="180" y="160" width="440" height="292" />
      <Crenels x1={180} x2={620} y={160} />
      <rect x="180" y="174" width="440" height="20" />
      <g opacity=".6">
        <Diamonds x1={184} x2={616} y={184} size={6} />
      </g>
      {/* sign panel with the arch mark and stripes */}
      <rect x="286" y="208" width="228" height="46" rx="4" />
      <path d="M304 246 V228 a10 10 0 0 1 20 0 v18" strokeWidth="2.4" />
      <path d="M340 222 H496 M340 232 H470 M340 242 H486" opacity=".55" />
      {/* loading bay with roller door */}
      <rect x="300" y="272" width="200" height="180" />
      <g opacity=".45">
        {[288, 304, 320, 336, 352, 368, 384, 400, 416, 432].map((y) => (
          <path key={y} d={`M306 ${y} H494`} />
        ))}
      </g>
      <path d="M292 272 H508" strokeWidth="2.4" />
      {/* office: arched door + windows */}
      <path d="M212 452 V372 a26 26 0 0 1 52 0 V452" />
      <path d="M220 452 V376 a18 18 0 0 1 36 0 V452" opacity=".5" />
      <path d="M536 340 V310 a16 16 0 0 1 32 0 V340 Z M216 330 V300 a16 16 0 0 1 32 0 V330 Z" />
      <path d="M552 300 V340 M232 290 V330" opacity=".5" />
      {/* small annex warehouse */}
      <path d="M620 452 V250 H740 V452" />
      <path d="M620 250 L680 224 L740 250" />
      <rect x="648" y="330" width="64" height="122" />
      <g opacity=".45">
        {[346, 362, 378, 394, 410, 426].map((y) => (
          <path key={y} d={`M652 ${y} H708`} />
        ))}
      </g>
      {/* awning over the office door */}
      <path d="M200 350 H276 L268 340 H208 Z" />
      {/* lamp */}
      <path d="M520 300 h14 v-6 M520 300 l-4 8 h12" opacity=".7" />
      {/* parcels stacked by the door */}
      <g>
        <rect x="528" y="420" width="36" height="32" />
        <rect x="566" y="428" width="28" height="24" />
        <rect x="536" y="396" width="26" height="24" />
        <path d="M546 420 V452 M580 428 V452 M549 396 V420" opacity=".5" />
      </g>
    </svg>
  );
}
