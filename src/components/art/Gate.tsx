/* Bab Mansour, Meknes, drawn as fine line art. */
function Merlons({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const out = [];
  for (let x = x1 + 4; x + 14 <= x2; x += 26) {
    out.push(<path key={x} d={`M${x} ${y} v-14 l7 -6 l7 6 v14`} />);
  }
  return <>{out}</>;
}

function Diamonds({ x1, x2, y, size = 10 }: { x1: number; x2: number; y: number; size?: number }) {
  const out = [];
  for (let x = x1; x + size * 2 <= x2 + 0.1; x += size * 2) {
    out.push(<path key={x} d={`M${x} ${y} l${size} -${size} l${size} ${size} l-${size} ${size} z`} />);
  }
  return <>{out}</>;
}

export default function Gate({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 470" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      {/* ground */}
      <path d="M0 452 H800" strokeWidth="2" />
      {/* bastions */}
      <rect x="40" y="160" width="160" height="292" />
      <rect x="600" y="160" width="160" height="292" />
      <Merlons x1={40} x2={200} y={160} />
      <Merlons x1={600} x2={760} y={160} />
      {/* bastion arcades */}
      <path d="M78 452 V372 A42 42 0 1 1 162 372 V452" />
      <path d="M638 452 V372 A42 42 0 1 1 722 372 V452" />
      <path d="M60 210 h120 M60 222 h120 M620 210 h120 M620 222 h120" opacity=".6" />
      <g opacity=".55">
        <Diamonds x1={60} x2={180} y={250} size={10} />
        <Diamonds x1={620} x2={740} y={250} size={10} />
      </g>
      <path d="M90 300 V340 M150 300 V340 M650 300 V340 M710 300 V340" opacity=".5" />
      {/* central wall */}
      <rect x="200" y="96" width="400" height="356" />
      <Merlons x1={200} x2={600} y={96} />
      {/* calligraphy band (suggested) */}
      <path d="M220 118 c20 -10 30 10 50 0 s30 10 50 0 s30 10 50 0 s30 10 50 0 s30 10 50 0 s30 10 50 0 s30 10 40 0" opacity=".7" />
      {/* zellige band */}
      <rect x="230" y="132" width="340" height="24" />
      <g opacity=".7">
        <Diamonds x1={232} x2={568} y={144} size={8} />
      </g>
      {/* alfiz frame */}
      <rect x="262" y="170" width="276" height="282" />
      <rect x="272" y="180" width="256" height="272" opacity=".5" />
      {/* sebka lattice in the spandrels */}
      <g opacity=".45">
        <path d="M280 190 l30 30 l-30 30 M310 190 l-30 30 M520 190 l-30 30 l30 30 M490 190 l30 30" />
        <path d="M282 270 l16 16 l-16 16 M518 270 l-16 16 l16 16" />
      </g>
      {/* horseshoe arch */}
      <path d="M300 452 V292 A112 112 0 1 1 500 292 V452" strokeWidth="2" />
      <path d="M318 452 V292 A96 96 0 1 1 482 292 V452" />
      <path d="M318 292 H300 M482 292 H500" />
      {/* voussoir lines */}
      <g opacity=".5">
        <path d="M330 240 l-14 -10 M352 214 l-10 -14 M380 198 l-5 -16 M420 198 l5 -16 M448 214 l10 -14 M470 240 l14 -10" />
      </g>
      {/* marble columns beside the arch */}
      <path d="M244 452 V200 M256 452 V200 M544 452 V200 M556 452 V200" opacity=".7" />
      <path d="M238 200 h24 M538 200 h24 M238 452 h24 M538 452 h24" />
      {/* doors */}
      <path d="M330 452 V320 M470 452 V320 M400 452 V250" opacity=".35" />
    </svg>
  );
}
