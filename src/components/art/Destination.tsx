/* Drawn stand-in for the arrival photo: a French street at golden hour. */
function Building({ x, w, h, floors }: { x: number; w: number; h: number; floors: number }) {
  const base = 760;
  const top = base - h;
  const winW = 18;
  const cols = Math.max(2, Math.floor((w - 20) / 34));
  const gap = (w - cols * winW) / (cols + 1);
  const rows = [];
  for (let f = 0; f < floors; f++) {
    for (let c = 0; c < cols; c++) {
      rows.push(<rect key={`${f}-${c}`} x={x + gap + c * (winW + gap)} y={top + 26 + f * ((h - 70) / floors)} width={winW} height="26" fill="#9E6B45" opacity=".55" />);
    }
  }
  return (
    <g>
      {/* mansard roof */}
      <path d={`M${x - 4} ${top} L${x + 10} ${top - 34} H${x + w - 10} L${x + w + 4} ${top} Z`} fill="#8C6A5A" />
      <rect x={x} y={top} width={w} height={h} fill="#EBCB9C" />
      <rect x={x} y={top} width={w} height="8" fill="#D9B07A" />
      {rows}
      <rect x={x} y={base - 54} width={w} height="54" fill="#D9B07A" />
    </g>
  );
}

export default function Destination({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dst-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F2B562" />
          <stop offset=".55" stopColor="#F6D39A" />
          <stop offset="1" stopColor="#F3E7D3" />
        </linearGradient>
        <radialGradient id="dst-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset=".4" stopColor="#FFE0A0" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFE0A0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#dst-sky)" />
      <circle cx="420" cy="470" r="230" fill="url(#dst-sun)" />
      {/* Eiffel Tower in the distance */}
      <g fill="#B98A62" opacity=".7">
        <rect x="1098" y="176" width="4" height="30" />
        <path d="M1093 206 H1107 L1117 380 H1083 Z" />
        <rect x="1072" y="380" width="56" height="10" />
        <path d="M1077 390 H1123 L1145 540 H1055 Z" />
        <rect x="1036" y="540" width="128" height="12" />
        <path d="M1042 552 H1158 L1206 760 H1172 Q1100 628 1028 760 H994 Z" />
      </g>
      <g stroke="#F3E7D3" strokeWidth="1.2" opacity=".35" fill="none">
        <path d="M1088 300 L1112 330 M1112 300 L1088 330 M1068 460 L1132 500 M1132 460 L1068 500" />
      </g>
      {/* Haussmann street */}
      <Building x={0} w={220} h={330} floors={5} />
      <Building x={230} w={190} h={290} floors={4} />
      <Building x={760} w={200} h={310} floors={5} />
      <Building x={1180} w={260} h={340} floors={5} />
      {/* the destination agency: storefront with awning and parcels */}
      <g>
        <rect x="470" y="520" width="250" height="240" fill="#F3E2C4" />
        <rect x="470" y="520" width="250" height="16" fill="#D9B07A" />
        <path d="M460 600 H730 L714 640 H476 Z" fill="#C4613F" />
        <path d="M476 640 h24 v-40 M524 640 v-40 M572 640 v-40 M620 640 v-40 M668 640 v-40" stroke="#A44C2E" strokeWidth="3" fill="none" />
        <rect x="492" y="660" width="90" height="100" fill="#1B2858" opacity=".85" />
        <rect x="604" y="660" width="96" height="100" fill="#1B2858" opacity=".85" />
        <rect x="500" y="548" width="190" height="40" rx="4" fill="#FBF5EA" />
        <path d="M520 580 V564 a9 9 0 0 1 18 0 v16" stroke="#C4613F" strokeWidth="4" fill="none" />
        <rect x="550" y="562" width="120" height="6" fill="#C4613F" />
        <rect x="550" y="572" width="90" height="4" fill="#2B47C9" />
        <rect x="616" y="716" width="34" height="34" fill="#D9A766" />
        <rect x="654" y="724" width="28" height="26" fill="#C99558" />
      </g>
      {/* pavement + street */}
      <rect x="0" y="760" width="1440" height="26" fill="#CDB08A" />
      <rect x="0" y="786" width="1440" height="114" fill="#B8977A" />
      <path d="M0 846 H1440" stroke="#F3E7D3" strokeWidth="4" strokeDasharray="40 36" opacity=".7" />
      {/* street lamps */}
      <g stroke="#5A3B2A" strokeWidth="5">
        <path d="M740 760 V640 M960 760 V640" />
      </g>
      <g fill="#FFE2A8">
        <circle cx="740" cy="632" r="10" />
        <circle cx="960" cy="632" r="10" />
      </g>
    </svg>
  );
}
