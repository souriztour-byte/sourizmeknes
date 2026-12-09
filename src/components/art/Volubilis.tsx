/* Drawn stand-in for the Volubilis golden-hour photo. */
function Column({ x, h, base = 760 }: { x: number; h: number; base?: number }) {
  return (
    <g>
      <rect x={x} y={base - h} width="26" height={h} fill="#E9C38A" />
      <rect x={x + 18} y={base - h} width="8" height={h} fill="#C99A5E" />
      <rect x={x - 6} y={base - h - 14} width="38" height="14" fill="#D9AE72" />
      <rect x={x - 4} y={base - 10} width="34" height="10" fill="#C99A5E" />
    </g>
  );
}

export default function Volubilis({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vol-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F2B562" />
          <stop offset=".55" stopColor="#F6D39A" />
          <stop offset="1" stopColor="#F3E7D3" />
        </linearGradient>
        <radialGradient id="vol-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset=".4" stopColor="#FFE0A0" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFE0A0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#vol-sky)" />
      <circle cx="1060" cy="470" r="240" fill="url(#vol-sun)" />
      {/* Zerhoun mountain */}
      <path d="M0 560 C220 420 420 380 640 450 S1040 470 1200 420 S1380 440 1440 460 V900 H0Z" fill="#C98F63" opacity=".55" />
      <path d="M0 640 C300 590 620 640 900 610 S1300 600 1440 620 V900 H0Z" fill="#B98A55" opacity=".6" />
      {/* plain */}
      <path d="M0 740 C360 700 900 720 1440 700 V900 H0Z" fill="#CFA46A" />
      {/* Arch of Caracalla */}
      <g>
        <rect x="300" y="470" width="300" height="290" fill="#E2B57A" />
        <rect x="290" y="450" width="320" height="28" fill="#D29F62" />
        <rect x="282" y="436" width="336" height="16" fill="#C68F55" />
        <path d="M380 760 V600 A70 70 0 0 1 520 600 V760Z" fill="#9A6A3E" />
        <rect x="318" y="520" width="20" height="240" fill="#F0CB92" />
        <rect x="562" y="520" width="20" height="240" fill="#F0CB92" />
        <rect x="312" y="506" width="32" height="14" fill="#D29F62" />
        <rect x="556" y="506" width="32" height="14" fill="#D29F62" />
        <path d="M300 760 V470 h12 V760Z" fill="#C99A5E" opacity=".6" />
      </g>
      {/* basilica columns */}
      <Column x={820} h={300} />
      <Column x={880} h={330} />
      <Column x={940} h={300} />
      <Column x={1000} h={260} />
      <Column x={1120} h={210} />
      <rect x="806" y="416" width="190" height="18" fill="#D29F62" />
      {/* stones */}
      <g fill="#B98A55">
        <rect x="660" y="740" width="60" height="22" />
        <rect x="1180" y="748" width="80" height="18" />
        <rect x="140" y="752" width="70" height="16" />
      </g>
      {/* stork nest on a column */}
      <path d="M874 418 q20 -14 42 0" stroke="#5A3B2A" strokeWidth="6" fill="none" />
    </svg>
  );
}
