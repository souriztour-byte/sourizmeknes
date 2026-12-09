/* Night medina skyline in fine line art. */
const STARS = [
  [80, 60], [190, 120], [260, 40], [410, 90], [520, 30], [640, 110], [760, 50], [880, 100], [990, 40], [1100, 120], [1160, 70], [330, 160], [720, 170], [1040, 180], [150, 200],
];

export default function Medina({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.4">
      <g fill="currentColor" stroke="none" opacity=".8">
        {STARS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1.3} />
        ))}
      </g>
      {/* crescent moon */}
      <path d="M980 150 a34 34 0 1 0 30 52 a28 28 0 1 1 -30 -52 z" fill="currentColor" stroke="none" opacity=".85" />
      {/* minaret */}
      <path d="M300 520 V250 h60 V520" />
      <path d="M296 250 h68 v-12 h-68 z M312 238 v-30 h36 v30 M330 208 v-24" />
      <circle cx="330" cy="180" r="4" />
      <path d="M314 290 h32 v30 h-32 z M314 350 h32 v30 h-32 z" opacity=".7" />
      <path d="M306 262 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8" opacity=".6" />
      {/* houses */}
      <path d="M0 520 V400 h120 v-40 h90 V520" />
      <path d="M210 520 V420 h90" />
      <path d="M360 520 V380 h140 v50 h80 V520" />
      <path d="M580 520 V350 h120 v60 h110 V520" />
      <path d="M810 520 V390 h150 v-30 h100 V520" />
      <path d="M1060 520 V410 h140" />
      {/* domes */}
      <path d="M620 350 a40 40 0 0 1 80 0" />
      <path d="M880 390 a30 30 0 0 1 60 0" />
      {/* arched doors + windows */}
      <path d="M40 520 v-50 a18 18 0 0 1 36 0 v50" />
      <path d="M150 520 v-60 a20 20 0 0 1 40 0 v60" />
      <path d="M400 520 v-56 a20 20 0 0 1 40 0 v56" />
      <path d="M620 520 v-70 a26 26 0 0 1 52 0 v70" />
      <path d="M860 520 v-52 a18 18 0 0 1 36 0 v52" />
      <path d="M1100 520 v-48 a18 18 0 0 1 36 0 v48" />
      <g opacity=".7">
        <path d="M150 400 h16 v18 h-16 z M520 450 h16 v18 h-16 z M740 430 h16 v18 h-16 z M980 400 h16 v18 h-16 z" />
      </g>
      {/* hanging lanterns */}
      <g>
        <path d="M480 380 v20 M470 400 h20 l-4 22 h-12 z" />
        <path d="M760 410 v18 M750 428 h20 l-4 22 h-12 z" />
        <path d="M1020 360 v20 M1010 380 h20 l-4 22 h-12 z" />
      </g>
      <g fill="#E7A955" stroke="none" opacity=".9">
        <circle cx="480" cy="412" r="4" />
        <circle cx="760" cy="440" r="4" />
        <circle cx="1020" cy="392" r="4" />
      </g>
    </svg>
  );
}
