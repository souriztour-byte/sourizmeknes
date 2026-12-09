import { useId } from "react";

/* The guide vehicle: a realistic box truck, side view, facing right (LTR "forward").
   (File kept as Jeep.tsx so every scene picks it up.) */

function Wheel({ cx, cy, rim }: { cx: number; cy: number; rim: string }) {
  const nuts = [0, 72, 144, 216, 288].map((a) => {
    const r = (a * Math.PI) / 180;
    return [cx + Math.cos(r) * 6.5, cy + Math.sin(r) * 6.5];
  });
  return (
    <g data-wheel>
      <circle cx={cx} cy={cy} r="20" fill="#1c1c1f" />
      <circle cx={cx} cy={cy} r="17.5" fill="none" stroke="#34343a" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="12" fill={`url(#${rim})`} stroke="#6d6d72" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="4.5" fill="#3a3a3f" />
      {nuts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="#4a4a50" />
      ))}
      <path d={`M${cx - 9} ${cy - 6} a11 11 0 0 1 8 -5`} stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" fill="none" />
    </g>
  );
}

export default function Jeep({ className, beam = false }: { className?: string; beam?: boolean }) {
  // Unique gradient ids per instance: a hidden copy must not own the gradients the visible one uses.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (name: string) => `tk-${name}-${uid}`;
  return (
    <svg className={className} viewBox="0 0 360 160" overflow="visible" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id("beam")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FFE9B8" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFE9B8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("box")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#F4EFE6" />
          <stop offset="1" stopColor="#DCD3C4" />
        </linearGradient>
        <linearGradient id={id("cab")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#D9714F" />
          <stop offset=".6" stopColor="#C4613F" />
          <stop offset="1" stopColor="#9E472A" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#3A4F86" />
          <stop offset="1" stopColor="#141D3D" />
        </linearGradient>
        <linearGradient id={id("rim")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#EDEDED" />
          <stop offset="1" stopColor="#8C8C91" />
        </linearGradient>
        <linearGradient id={id("metal")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#E4E4E6" />
          <stop offset=".5" stopColor="#A9A9AE" />
          <stop offset="1" stopColor="#6F6F75" />
        </linearGradient>
      </defs>

      {/* headlight beam, only visible at night */}
      <polygon data-beam points="346,94 580,58 580,134" fill={`url(#${id("beam")})`} opacity={beam ? 1 : 0} />

      {/* ground shadow */}
      <ellipse cx="182" cy="152" rx="168" ry="6" fill="#000" opacity=".18" />

      {/* chassis */}
      <rect x="14" y="110" width="318" height="10" rx="2" fill="#2A2A2E" />

      {/* exhaust stack */}
      <rect x="230" y="4" width="5" height="70" rx="2" fill={`url(#${id("metal")})`} />

      {/* cargo box */}
      <rect x="8" y="12" width="220" height="100" rx="3" fill={`url(#${id("box")})`} stroke="#8E877C" strokeWidth="1.2" />
      <rect x="8" y="12" width="220" height="6" rx="2" fill="#B9B0A2" />
      <rect x="8" y="104" width="220" height="8" fill="#C7BDAD" />
      <g stroke="#8E877C" strokeOpacity=".28" strokeWidth="1">
        {[30, 52, 74, 96, 118, 140, 162, 184, 206].map((x) => (
          <path key={x} d={`M${x} 18 V104`} />
        ))}
      </g>
      {/* rear door edge + hinges */}
      <path d="M13 18 V104" stroke="#8E877C" strokeWidth="1.5" />
      <rect x="10" y="30" width="5" height="8" rx="1" fill="#8E877C" />
      <rect x="10" y="84" width="5" height="8" rx="1" fill="#8E877C" />
      {/* livery: terracotta + majorelle stripes, arch mark */}
      <rect x="14" y="70" width="214" height="12" fill="#C4613F" />
      <rect x="14" y="84" width="214" height="4" fill="#2B47C9" />
      <path d="M150 62 V40 a14 14 0 0 1 28 0 v22" fill="none" stroke="#C4613F" strokeWidth="4" />
      <path d="M157 62 V42 a7 7 0 0 1 14 0 v20" fill="none" stroke="#C4613F" strokeWidth="2" opacity=".6" />
      {/* side marker lights */}
      {[34, 92, 150, 208].map((x) => (
        <rect key={x} x={x} y="106" width="6" height="3" rx="1" fill="#F2A23A" />
      ))}
      {/* tail light */}
      <rect x="6" y="94" width="5" height="10" rx="1" fill="#D93A2B" />

      {/* gap between box and cab */}
      <rect x="228" y="40" width="8" height="70" fill="#2A2A2E" />

      {/* cab roof deflector */}
      <path d="M242 30 L247 10 Q249 6 255 6 L302 6 Q308 6 309 12 L313 30 Z" fill="#D9714F" stroke="#8A3E24" strokeWidth="1" />
      {/* cab body */}
      <path
        d="M236 112 V38 Q236 30 244 30 L314 30 Q327 30 331 42 L345 86 Q347 92 347 100 V112 Z"
        fill={`url(#${id("cab")})`}
        stroke="#8A3E24"
        strokeWidth="1.2"
      />
      {/* windscreen + side window */}
      <path d="M272 38 H318 Q322 38 324 43 L334 72 H272 Z" fill={`url(#${id("glass")})`} />
      <path d="M244 40 H266 V72 H244 Z" fill={`url(#${id("glass")})`} />
      <path d="M282 40 L292 40 L280 70 L272 70 Z" fill="#fff" opacity=".18" />
      <path d="M250 42 L256 42 L248 66 L244 66 Z" fill="#fff" opacity=".15" />
      {/* door */}
      <path d="M241 36 V106 H302 V76 L270 76 V36" fill="none" stroke="#8A3E24" strokeWidth="1.2" />
      <rect x="290" y="82" width="9" height="3" rx="1.5" fill="#5A2A18" />
      {/* step + fuel tank */}
      <rect x="252" y="108" width="24" height="4" rx="1" fill="#3A3A3F" />
      <rect x="188" y="114" width="34" height="14" rx="6" fill={`url(#${id("metal")})`} />
      {/* grille, headlight, indicator, bumper */}
      <g stroke="#7A3520" strokeWidth="1.5">
        <path d="M338 82 L344 82 M339 86 L345 86 M340 90 L346 90" />
      </g>
      <rect x="337" y="94" width="11" height="7" rx="2" fill="#FFF3C8" stroke="#8A3E24" strokeWidth="1" />
      <rect x="331" y="96" width="5" height="4" rx="1" fill="#F2A23A" />
      <rect x="300" y="106" width="52" height="10" rx="3" fill="#36363B" />
      {/* mirror */}
      <path d="M326 44 L348 40" stroke="#2A2A2E" strokeWidth="2" />
      <rect x="346" y="32" width="6" height="22" rx="2" fill="#2A2A2E" />

      {/* mudguards */}
      <path d="M28 120 a27 27 0 0 1 94 0" fill="none" stroke="#2A2A2E" strokeWidth="5" />
      <path d="M272 116 a24 24 0 0 1 48 0" fill="none" stroke="#2A2A2E" strokeWidth="5" />

      {/* wheels */}
      <Wheel cx={52} cy={132} rim={id("rim")} />
      <Wheel cx={98} cy={132} rim={id("rim")} />
      <Wheel cx={296} cy={132} rim={id("rim")} />
    </svg>
  );
}
