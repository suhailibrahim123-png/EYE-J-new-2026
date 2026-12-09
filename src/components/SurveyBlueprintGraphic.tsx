import type { BlueprintVariant } from '../utils/surveyUtils';

interface SurveyBlueprintGraphicProps {
  variant: BlueprintVariant;
  className?: string;
}

export function SurveyBlueprintGraphic({ variant, className = '' }: SurveyBlueprintGraphicProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#0B192C] text-blue-200 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 480"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="0.75"
            />
          </pattern>
          <pattern id={`subgrid-${variant}`} width="128" height="128" patternUnits="userSpaceOnUse">
            <rect width="128" height="128" fill={`url(#grid-${variant})`} />
            <path
              d="M 128 0 L 0 0 0 128"
              fill="none"
              stroke="rgba(59, 130, 246, 0.22)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="640" height="480" fill="#0B192C" />
        <rect width="640" height="480" fill={`url(#subgrid-${variant})`} />

        {/* Architectural drafting frame */}
        <rect
          x="20"
          y="20"
          width="600"
          height="440"
          fill="none"
          stroke="rgba(148, 163, 184, 0.3)"
          strokeWidth="1"
        />

        {/* North indicator */}
        <g transform="translate(574, 58)">
          <circle cx="0" cy="0" r="18" fill="none" stroke="rgba(148,163,184,0.45)" strokeWidth="1" />
          <polygon points="0,-13 5,6 0,2 -5,6" fill="#3B82F6" />
          <text
            x="0"
            y="-22"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            N
          </text>
        </g>

        {variant === 'topographic-contours' && (
          <g fill="none">
            <path d="M55,390 C130,310 190,340 280,260 C360,190 450,230 580,140" stroke="#3B82F6" strokeWidth="2" />
            <path d="M55,345 C140,260 210,295 300,215 C380,145 460,185 580,95" stroke="#60A5FA" strokeWidth="1.25" opacity="0.8" />
            <path d="M55,300 C150,215 230,250 320,170 C400,105 470,140 570,60" stroke="#93C5FD" strokeWidth="1" opacity="0.65" />
            <path d="M80,430 C160,360 240,385 330,315 C420,245 490,275 585,205" stroke="#3B82F6" strokeWidth="1.5" opacity="0.7" />
            <path d="M140,445 C220,395 295,415 390,355 C470,305 520,320 590,265" stroke="#60A5FA" strokeWidth="1" opacity="0.55" />
            <ellipse cx="290" cy="220" rx="88" ry="44" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 4" />
            <ellipse cx="290" cy="220" rx="46" ry="22" stroke="#93C5FD" strokeWidth="1.25" />
            {[
              [290, 220, 'RL 142.50m'],
              [140, 315, 'RL 138.00m'],
              [445, 195, 'RL 140.25m'],
            ].map(([x, y, label]) => (
              <g key={String(label)}>
                <circle cx={Number(x)} cy={Number(y)} r="4" fill="#F8FAFC" />
                <text
                  x={Number(x) + 10}
                  y={Number(y) + 4}
                  fill="#E2E8F0"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {label}
                </text>
              </g>
            ))}
          </g>
        )}

        {variant === 'piling-grid' && (
          <g>
            {/* Structural gridlines */}
            {[110, 195, 280, 365, 450, 535].map((x, idx) => (
              <g key={`vx-${x}`}>
                <line x1={x} y1="65" x2={x} y2="415" stroke="rgba(148,163,184,0.35)" strokeDasharray="5 5" />
                <text x={x} y="55" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {`G${idx + 1}`}
                </text>
              </g>
            ))}
            {[105, 180, 255, 330, 405].map((y, idx) => (
              <g key={`hy-${y}`}>
                <line x1="75" y1={y} x2="565" y2={y} stroke="rgba(148,163,184,0.35)" strokeDasharray="5 5" />
                <text x="58" y={y + 4} textAnchor="end" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {String.fromCharCode(65 + idx)}
                </text>
              </g>
            ))}
            {/* Pile cap clusters */}
            {[110, 195, 280, 365, 450, 535].flatMap((x) =>
              [105, 180, 255, 330, 405].map((y) => (
                <g key={`pile-${x}-${y}`}>
                  <rect x={x - 16} y={y - 16} width="32" height="32" fill="rgba(37,99,235,0.16)" stroke="#3B82F6" strokeWidth="1" />
                  <circle cx={x - 7} cy={y - 7} r="3" fill="#F8FAFC" />
                  <circle cx={x + 7} cy={y - 7} r="3" fill="#F8FAFC" />
                  <circle cx={x - 7} cy={y + 7} r="3" fill="#F8FAFC" />
                  <circle cx={x + 7} cy={y + 7} r="3" fill="#F8FAFC" />
                </g>
              ))
            )}
          </g>
        )}

        {variant === 'road-profile' && (
          <g fill="none">
            {/* Horizontal corridor alignment top */}
            <path d="M60,150 Q210,70 340,145 T580,115" stroke="#3B82F6" strokeWidth="18" opacity="0.22" />
            <path d="M60,150 Q210,70 340,145 T580,115" stroke="#60A5FA" strokeWidth="2" strokeDasharray="8 6" />
            <path d="M60,140 Q210,60 340,135 T580,105" stroke="#E2E8F0" strokeWidth="1.2" />
            <path d="M60,160 Q210,80 340,155 T580,125" stroke="#E2E8F0" strokeWidth="1.2" />

            {/* Longitudinal L-section elevation graph bottom */}
            <line x1="60" y1="395" x2="580" y2="395" stroke="#64748B" strokeWidth="1.5" />
            <line x1="60" y1="255" x2="60" y2="395" stroke="#64748B" strokeWidth="1.5" />
            <polyline
              points="60,340 130,322 210,336 290,305 370,318 450,290 530,304 580,285"
              stroke="#94A3B8"
              strokeWidth="1.75"
            />
            <polyline
              points="60,350 210,325 370,310 580,280"
              stroke="#3B82F6"
              strokeWidth="2.5"
            />
            {[60, 164, 268, 372, 476, 580].map((x, idx) => (
              <g key={`ch-${x}`}>
                <line x1={x} y1="395" x2={x} y2="403" stroke="#94A3B8" strokeWidth="1.5" />
                <text x={x} y="420" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {`0+${idx * 200}`}
                </text>
              </g>
            ))}
          </g>
        )}

        {variant === 'plot-demarcation' && (
          <g>
            {/* Outer parcel polygon */}
            <polygon
              points="100,115 390,85 530,195 475,385 155,395 80,245"
              fill="rgba(37, 99, 235, 0.14)"
              stroke="#60A5FA"
              strokeWidth="2.2"
            />
            {/* Internal plot subdivisions */}
            <line x1="255" y1="99" x2="270" y2="391" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="6 4" />
            <line x1="390" y1="85" x2="380" y2="388" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="6 4" />
            <line x1="90" y1="245" x2="505" y2="245" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="6 4" />
            {/* Corner stones */}
            {[
              [100, 115, 'P1'],
              [390, 85, 'P2'],
              [530, 195, 'P3'],
              [475, 385, 'P4'],
              [155, 395, 'P5'],
              [80, 245, 'P6'],
            ].map(([x, y, id]) => (
              <g key={String(id)}>
                <circle cx={Number(x)} cy={Number(y)} r="6" fill="#0B192C" stroke="#F8FAFC" strokeWidth="2" />
                <text
                  x={Number(x) + 10}
                  y={Number(y) - 8}
                  fill="#F8FAFC"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {id}
                </text>
              </g>
            ))}
            <text x="175" y="185" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">PLOT A-01</text>
            <text x="310" y="185" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">PLOT A-02</text>
            <text x="185" y="325" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">PLOT B-01</text>
            <text x="315" y="325" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">PLOT B-02</text>
          </g>
        )}

        {variant === 'arcgis-parcel' && (
          <g>
            <polygon points="70,130 230,90 280,210 140,260" fill="rgba(59,130,246,0.28)" stroke="#60A5FA" strokeWidth="1.5" />
            <polygon points="230,90 420,110 440,225 280,210" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" strokeWidth="1.5" />
            <polygon points="140,260 280,210 340,360 150,390" fill="rgba(37,99,235,0.18)" stroke="#93C5FD" strokeWidth="1.5" />
            <polygon points="280,210 440,225 545,335 340,360" fill="rgba(59,130,246,0.34)" stroke="#F8FAFC" strokeWidth="1.8" />
            <path d="M60,315 Q260,295 570,185" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="6 4" />
            <circle cx="408" cy="285" r="7" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />
            <text x="424" y="290" fill="#F8FAFC" fontSize="11" fontFamily="JetBrains Mono, monospace">UTM 43N · GIS</text>
          </g>
        )}

        {variant === 'civil3d-tin' && (
          <g fill="none">
            {/* Triangulated Irregular Network (TIN) mesh */}
            <polygon points="85,350 185,220 270,310" stroke="#3B82F6" strokeWidth="1.2" fill="rgba(37,99,235,0.12)" />
            <polygon points="185,220 305,155 270,310" stroke="#60A5FA" strokeWidth="1.2" fill="rgba(59,130,246,0.18)" />
            <polygon points="305,155 435,195 270,310" stroke="#3B82F6" strokeWidth="1.2" fill="rgba(37,99,235,0.14)" />
            <polygon points="305,155 425,105 435,195" stroke="#93C5FD" strokeWidth="1.2" fill="rgba(96,165,250,0.22)" />
            <polygon points="435,195 555,255 415,355" stroke="#3B82F6" strokeWidth="1.2" fill="rgba(37,99,235,0.15)" />
            <polygon points="270,310 435,195 415,355" stroke="#60A5FA" strokeWidth="1.2" fill="rgba(59,130,246,0.1)" />
            <polygon points="85,350 270,310 230,415" stroke="#60A5FA" strokeWidth="1.2" />
            <polygon points="270,310 415,355 230,415" stroke="#3B82F6" strokeWidth="1.2" />
            {[
              [185, 220],
              [305, 155],
              [425, 105],
              [435, 195],
              [270, 310],
              [415, 355],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.5" fill="#F8FAFC" />
            ))}
          </g>
        )}

        {variant === 'layout-staking' && (
          <g>
            {/* Architectural building footprint & offset stakes */}
            <rect x="135" y="105" width="370" height="270" fill="rgba(37,99,235,0.14)" stroke="#60A5FA" strokeWidth="2" />
            <rect x="175" y="145" width="290" height="190" fill="none" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1="320" y1="75" x2="320" y2="405" stroke="#3B82F6" strokeWidth="1.25" />
            <line x1="95" y1="240" x2="545" y2="240" stroke="#3B82F6" strokeWidth="1.25" />
            {[
              [135, 105],
              [320, 105],
              [505, 105],
              [135, 240],
              [505, 240],
              [135, 375],
              [320, 375],
              [505, 375],
            ].map(([x, y], idx) => (
              <g key={idx}>
                <circle cx={x} cy={y} r="8" fill="none" stroke="#93C5FD" strokeWidth="1.2" />
                <line x1={x - 11} y1={y} x2={x + 11} y2={y} stroke="#F8FAFC" strokeWidth="1" />
                <line x1={x} y1={y - 11} x2={x} y2={y + 11} stroke="#F8FAFC" strokeWidth="1" />
              </g>
            ))}
          </g>
        )}

        {variant === 'gnss-network' && (
          <g>
            {/* Geodetic baseline triangles */}
            <polygon points="145,345 315,120 510,275" fill="rgba(37,99,235,0.14)" stroke="#60A5FA" strokeWidth="1.8" />
            <line x1="145" y1="345" x2="355" y2="385" stroke="#93C5FD" strokeWidth="1.4" />
            <line x1="510" y1="275" x2="355" y2="385" stroke="#93C5FD" strokeWidth="1.4" />
            <line x1="315" y1="120" x2="355" y2="385" stroke="#3B82F6" strokeWidth="1.4" strokeDasharray="5 5" />
            {[
              [315, 120, 'BASE-01'],
              [145, 345, 'BM-02'],
              [510, 275, 'BM-03'],
              [355, 385, 'ROVER-RTK'],
            ].map(([x, y, label]) => (
              <g key={String(label)}>
                <circle cx={Number(x)} cy={Number(y)} r="16" fill="none" stroke="rgba(59,130,246,0.45)" strokeWidth="1.2" />
                <polygon
                  points={`${x},${Number(y) - 6} ${Number(x) + 6},${Number(y) + 5} ${Number(x) - 6},${Number(y) + 5}`}
                  fill="#F8FAFC"
                />
                <text
                  x={Number(x) + 20}
                  y={Number(y) + 4}
                  fill="#E2E8F0"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {label}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Bottom drafting title bar */}
        <g transform="translate(36, 434)">
          <text x="0" y="0" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            EYE J DIGITAL LAND SURVEY · CAD / GIS DELIVERABLE SAMPLE
          </text>
          <text x="568" y="0" textAnchor="end" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">
            SCALE 1:500 · WGS84 / UTM
          </text>
        </g>
      </svg>
    </div>
  );
}
