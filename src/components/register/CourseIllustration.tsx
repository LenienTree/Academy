// src/components/register/CourseIllustration.tsx
import React from 'react';

export type IllustrationVariant = 'fullstack' | 'vlsi' | 'uiux' | 'autocad' | 'cybersecurity';

interface CourseIllustrationProps {
  variant: IllustrationVariant;
  className?: string;
}

export function CourseIllustration({ variant, className = '' }: CourseIllustrationProps) {
  switch (variant) {
    case 'fullstack':
      return (
        <div className={`w-full h-[195px] sm:h-[165px] bg-[#19181D] flex items-center justify-center p-3 sm:p-5 relative overflow-hidden ${className}`}>
          <svg viewBox="0 0 220 130" className="w-full h-full max-w-[230px] sm:max-w-[200px] scale-115 sm:scale-100 transition-transform" aria-hidden="true">
            {/* Cream Browser Window */}
            <rect x="16" y="14" width="150" height="94" fill="#F5EFE3" />
            <circle cx="27" cy="23" r="2.5" fill="#FE6500" />
            <circle cx="35" cy="23" r="2.5" fill="#19181D" />
            <circle cx="43" cy="23" r="2.5" fill="#9E9890" />
            {/* Code Bars */}
            <rect x="28" y="38" width="46" height="6" fill="#19181D" />
            <rect x="28" y="51" width="74" height="5" fill="#FE6500" />
            <rect x="38" y="63" width="62" height="5" fill="#9E9890" />
            <rect x="38" y="75" width="48" height="5" fill="#19181D" />
            <rect x="28" y="87" width="34" height="5" fill="#9E9890" />
            {/* Overlapping Orange Code Badge */}
            <rect x="134" y="48" width="68" height="56" fill="#FE6500" />
            <text
              x="168"
              y="82"
              textAnchor="middle"
              fill="#19181D"
              fontFamily="monospace"
              fontWeight="700"
              fontSize="20"
            >
              {'</>'}
            </text>
          </svg>
        </div>
      );

    case 'vlsi':
      return (
        <div className={`w-full h-[195px] sm:h-[165px] bg-[#FE6500] flex items-center justify-center p-3 sm:p-4 relative overflow-hidden ${className}`}>
          <svg viewBox="0 0 240 140" className="w-full h-full max-w-[240px] sm:max-w-[210px] scale-115 sm:scale-100 transition-transform" aria-hidden="true">
            {/* PCB White Circuit Traces */}
            <path d="M0 30 H48 L62 44" stroke="#F5EFE3" strokeWidth="2" fill="none" />
            <rect x="44" y="26" width="7" height="7" fill="#F5EFE3" />
            <path d="M0 112 H36 V88 H65" stroke="#F5EFE3" strokeWidth="2" fill="none" />
            <rect x="33" y="85" width="7" height="7" fill="#F5EFE3" />
            <path d="M240 106 H188 V86 H165" stroke="#F5EFE3" strokeWidth="2" fill="none" />
            <rect x="185" y="102" width="7" height="7" fill="#F5EFE3" />

            {/* Top & Bottom Chip Pins */}
            {[94, 106, 118, 130, 142].map((x) => (
              <React.Fragment key={x}>
                <rect x={x} y="18" width="5" height="14" fill="#19181D" />
                <rect x={x} y="108" width="5" height="14" fill="#19181D" />
              </React.Fragment>
            ))}
            {/* Left & Right Chip Pins */}
            {[44, 56, 68, 80, 92].map((y) => (
              <React.Fragment key={y}>
                <rect x="70" y={y} width="14" height="5" fill="#19181D" />
                <rect x="156" y={y} width="14" height="5" fill="#19181D" />
              </React.Fragment>
            ))}

            {/* Main IC Package */}
            <rect x="84" y="32" width="72" height="76" fill="#19181D" />
            <rect x="97" y="45" width="46" height="50" fill="#F5EFE3" />
            <rect x="108" y="57" width="24" height="26" fill="#FE6500" />
          </svg>
        </div>
      );

    case 'uiux':
      return (
        <div className={`w-full h-[195px] sm:h-[165px] bg-[#DFD3C5] flex items-center justify-center p-3 sm:p-5 relative overflow-hidden ${className}`}>
          <svg viewBox="0 0 230 135" className="w-full h-full max-w-[240px] sm:max-w-[210px] scale-115 sm:scale-100 transition-transform" aria-hidden="true">
            {/* Left Wireframe Artboard */}
            <rect x="18" y="18" width="76" height="96" fill="#F5EFE3" stroke="#19181D" strokeWidth="2.5" />
            <rect x="26" y="26" width="60" height="8" fill="#19181D" />
            <circle cx="42" cy="54" r="11" fill="#FE6500" />
            <rect x="59" y="46" width="24" height="5" fill="#19181D" />
            <rect x="59" y="55" width="18" height="4" fill="#8D867E" />
            <rect x="26" y="76" width="60" height="4" fill="#8D867E" />
            <rect x="26" y="94" width="28" height="10" fill="#FE6500" />

            {/* Connector Dashed Line */}
            <line x1="94" y1="62" x2="122" y2="62" stroke="#19181D" strokeWidth="2.5" strokeDasharray="5 4" />

            {/* Right Dark Component Card */}
            <rect x="122" y="28" width="84" height="68" fill="#19181D" />
            <rect x="133" y="40" width="38" height="5" fill="#F5EFE3" />
            <rect x="133" y="50" width="58" height="4" fill="#8D867E" />
            <rect x="133" y="68" width="44" height="14" fill="#FE6500" />

            {/* Orange Pointer Arrow */}
            <path
              d="M172 72 L176 108 L185 98 L195 111 L201 106 L191 93 L203 90 Z"
              fill="#FE6500"
              stroke="#F5EFE3"
              strokeWidth="2"
            />
          </svg>
        </div>
      );

    case 'autocad':
      return (
        <div
          className={`w-full h-[195px] sm:h-[165px] bg-[#F5EFE3] flex items-center justify-center p-3 sm:p-4 relative overflow-hidden ${className}`}
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(25,24,29,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,24,29,0.06) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <svg viewBox="0 0 240 135" className="w-full h-full max-w-[245px] sm:max-w-[220px] scale-115 sm:scale-100 transition-transform" aria-hidden="true">
            {/* Top Dimension Line */}
            <line x1="34" y1="20" x2="176" y2="20" stroke="#FE6500" strokeWidth="2.5" />
            <line x1="34" y1="14" x2="34" y2="26" stroke="#FE6500" strokeWidth="2.5" />
            <line x1="176" y1="14" x2="176" y2="26" stroke="#FE6500" strokeWidth="2.5" />

            {/* CAD Crosshair Circle */}
            <circle cx="204" cy="36" r="14" fill="none" stroke="#19181D" strokeWidth="2.2" />
            <line x1="204" y1="22" x2="204" y2="50" stroke="#19181D" strokeWidth="2" />
            <line x1="190" y1="36" x2="218" y2="36" stroke="#19181D" strokeWidth="2" />

            {/* Architectural Floor Plan Walls */}
            <rect x="34" y="34" width="142" height="82" fill="none" stroke="#19181D" strokeWidth="3.5" />
            <line x1="104" y1="34" x2="104" y2="116" stroke="#19181D" strokeWidth="3.5" />
            <line x1="34" y1="76" x2="90" y2="76" stroke="#19181D" strokeWidth="3.5" />
            <line x1="118" y1="76" x2="176" y2="76" stroke="#19181D" strokeWidth="3.5" />

            {/* Orange Door Swing Arc */}
            <path d="M90 76 A16 16 0 0 1 104 92" fill="none" stroke="#FE6500" strokeWidth="2.5" />
            <line x1="104" y1="76" x2="93" y2="88" stroke="#FE6500" strokeWidth="2.5" />

            {/* Orange Fixture Block */}
            <rect x="128" y="47" width="34" height="17" fill="#FE6500" />
          </svg>
        </div>
      );

    case 'cybersecurity':
    default:
      return (
        <div className={`w-full h-[195px] sm:h-[165px] bg-[#19181D] flex items-center justify-center p-3 sm:p-5 relative overflow-hidden ${className}`}>
          <svg viewBox="0 0 220 130" className="w-full h-full max-w-[230px] sm:max-w-[200px] scale-115 sm:scale-100 transition-transform" aria-hidden="true">
            {/* Terminal Frame */}
            <rect x="24" y="18" width="172" height="94" fill="none" stroke="#F5EFE3" strokeWidth="2" opacity="0.35" />
            {/* Orange Security Shield */}
            <path
              d="M110 26 L146 40 V68 C146 90 130 103 110 110 C90 103 74 90 74 68 V40 Z"
              fill="#FE6500"
            />
            {/* Keyhole / Lock Icon */}
            <circle cx="110" cy="63" r="8" fill="#19181D" />
            <path d="M106 68 L114 68 L116 84 L104 84 Z" fill="#19181D" />
          </svg>
        </div>
      );
  }
}
