export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="icon"
    >
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}

export function Monogram() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="monogram"
      fill="none"
    >
      <path
        d="M7 9h8c12 0 12 22 0 22H7V9Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M23 9v22m0-11L33 9M23 20l10 11"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function ProjectArt({
  kind,
}: {
  kind: "gideon" | "stacy" | "curriculum";
}) {
  return (
    <svg
      viewBox="0 0 400 180"
      fill="none"
      aria-hidden="true"
      className={`project-art ${kind}`}
    >
      <defs>
        <pattern
          id={`grid-${kind}`}
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <path d="M25 0H0V25" stroke="currentColor" strokeOpacity=".07" />
        </pattern>
      </defs>
      <path fill={`url(#grid-${kind})`} d="M0 0h400v180H0z" />
      {kind === "gideon" && (
        <g stroke="currentColor">
          <circle cx="200" cy="90" r="58" opacity=".2" />
          <circle cx="200" cy="90" r="37" opacity=".5" />
          <path d="m200 32 50 87H150l50-87Z" opacity=".65" />
          <path d="m200 148-50-87h100l-50 87Z" opacity=".65" />
          <circle cx="200" cy="90" r="8" fill="currentColor" />
          <path
            d="M50 90h91m119 0h90M200 8v20m0 124v20"
            strokeDasharray="3 5"
            opacity=".4"
          />
        </g>
      )}
      {kind === "stacy" && (
        <g stroke="currentColor">
          <path d="M40 135h320M40 90h320M40 45h320" opacity=".12" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <path
              key={i}
              d={`M${80 + i * 30} 133v-${20 + i * 9}`}
              strokeWidth="10"
              opacity={0.18 + i * 0.08}
            />
          ))}
          <path
            d="m75 101 40-8 35-21 40 5 35-28 40 2 55-31"
            strokeWidth="1.5"
          />
          <circle cx="320" cy="20" r="4" fill="currentColor" />
        </g>
      )}
      {kind === "curriculum" && (
        <g>
          {Array.from({ length: 100 }, (_, i) => (
            <rect
              key={i}
              x={100 + (i % 10) * 20}
              y={19 + Math.floor(i / 10) * 15}
              width="9"
              height="9"
              rx="1"
              stroke="currentColor"
              opacity={0.17 + Math.floor(i / 10) * 0.065}
            />
          ))}
          <path
            d="M80 19H65v144h15m240-144h15v144h-15"
            stroke="currentColor"
            opacity=".6"
          />
        </g>
      )}
    </svg>
  );
}
