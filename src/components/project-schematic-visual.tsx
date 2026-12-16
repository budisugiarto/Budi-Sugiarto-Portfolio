export function ProjectSchematicVisual({
  variant,
}: {
  variant: 'dark' | 'light';
}) {
  if (variant === 'dark') {
    return (
      <div className="project-schematic project-schematic--product" aria-hidden="true">
        <svg
          className="project-schematic__svg"
          viewBox="0 0 520 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Subtle concentric motif */}
          <circle cx="342" cy="160" r="108" stroke="rgba(254,206,4,0.16)" strokeWidth="1" />
          <circle cx="342" cy="160" r="72" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 5" />

          {/* Stage 1: Research/Flow Wireframe */}
          <g className="project-schematic__layer-base">
            <rect
              x="44"
              y="88"
              width="136"
              height="148"
              rx="10"
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            <rect x="60" y="106" width="54" height="7" rx="3.5" fill="rgba(255,255,255,0.42)" />
            <rect x="60" y="124" width="104" height="28" rx="5" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" />
            <rect x="60" y="162" width="104" height="22" rx="5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
            <rect x="60" y="194" width="68" height="22" rx="5" fill="rgba(254,206,4,0.18)" stroke="rgba(254,206,4,0.5)" />
            <circle cx="152" cy="205" r="4" fill="#fece04" />
          </g>

          {/* Flow connector */}
          <path
            className="project-schematic__connector"
            d="M 180 162 C 216 162, 214 134, 250 134"
            stroke="#fece04"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="180" cy="162" r="3.5" fill="#fece04" />

          {/* Stage 2: Focal Prototype Screen */}
          <g className="project-schematic__layer-focus">
            <rect
              x="250"
              y="66"
              width="222"
              height="192"
              rx="12"
              fill="#153833"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.2"
            />
            <line x1="250" y1="92" x2="472" y2="92" stroke="rgba(255,255,255,0.12)" />
            <circle cx="268" cy="79" r="3" fill="rgba(255,255,255,0.35)" />
            <circle cx="280" cy="79" r="3" fill="rgba(255,255,255,0.2)" />
            <rect x="396" y="74" width="58" height="10" rx="5" fill="rgba(254,206,4,0.22)" />

            <rect x="270" y="110" width="96" height="9" rx="4.5" fill="rgba(255,255,255,0.85)" />
            <rect x="270" y="126" width="136" height="6" rx="3" fill="rgba(255,255,255,0.28)" />

            <rect
              x="270"
              y="146"
              width="182"
              height="58"
              rx="8"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.16)"
            />
            <rect x="284" y="159" width="66" height="32" rx="5" fill="rgba(255,255,255,0.09)" />
            <rect x="362" y="159" width="76" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
            <rect x="362" y="174" width="54" height="6" rx="3" fill="rgba(255,255,255,0.22)" />

            <rect x="270" y="218" width="96" height="24" rx="12" fill="#fece04" />
            <rect x="376" y="218" width="76" height="24" rx="12" stroke="rgba(255,255,255,0.28)" />
          </g>

          <text
            x="44"
            y="274"
            fill="rgba(255,255,255,0.68)"
            fontSize="10.5"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            KEBUTUHAN · ALUR · PROTOTIPE
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="project-schematic project-schematic--research" aria-hidden="true">
      <svg
        className="project-schematic__svg"
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Concentric square matrix motif positioned cleanly below top-left label */}
        <rect x="122" y="54" width="176" height="162" stroke="rgba(16,45,41,0.12)" strokeWidth="1" />
        <rect x="154" y="82" width="112" height="106" stroke="rgba(16,45,41,0.16)" strokeWidth="1" />

        {/* Quadrant axes */}
        <line x1="78" y1="135" x2="342" y2="135" stroke="rgba(16,45,41,0.28)" strokeWidth="1" />
        <line x1="210" y1="50" x2="210" y2="220" stroke="rgba(16,45,41,0.28)" strokeWidth="1" />

        {/* Optimal quadrant highlight */}
        <rect
          className="project-schematic__quadrant"
          x="210"
          y="62"
          width="110"
          height="73"
          fill="rgba(254,206,4,0.2)"
          stroke="rgba(16,45,41,0.2)"
          strokeDasharray="3 3"
        />

        {/* Comparative option nodes */}
        <circle cx="136" cy="182" r="5.5" fill="#e8ece5" stroke="#102d29" strokeWidth="1.5" />
        <circle cx="164" cy="104" r="5.5" fill="#e8ece5" stroke="#102d29" strokeWidth="1.5" />
        <circle cx="248" cy="172" r="5.5" fill="#e8ece5" stroke="#102d29" strokeWidth="1.5" />

        {/* Connecting comparison lines */}
        <path
          d="M 136 182 L 164 104 L 270 92 L 248 172"
          stroke="rgba(16,45,41,0.24)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Recommended option node */}
        <g className="project-schematic__node-selected">
          <circle cx="270" cy="92" r="16" fill="rgba(254,206,4,0.34)" stroke="#102d29" strokeWidth="1" />
          <circle cx="270" cy="92" r="7.5" fill="#fece04" stroke="#102d29" strokeWidth="1.8" />
        </g>

        {/* Clean axis & callout labels */}
        <text x="218" y="56" fill="#102d29" fontSize="9.5" fontWeight="600" letterSpacing="0.06em">
          DAMPAK TINGGI
        </text>
        <text x="294" y="149" fill="rgba(16,45,41,0.75)" fontSize="9.5" fontWeight="500">
          KESIAPAN
        </text>
        <text x="292" y="95" fill="#102d29" fontSize="10" fontWeight="600">
          Rekomendasi
        </text>
        <text x="34" y="242" fill="rgba(16,45,41,0.75)" fontSize="10" fontWeight="500" letterSpacing="0.06em">
          MATRIKS KEPUTUSAN TEKNOLOGI
        </text>
      </svg>
    </div>
  );
}
