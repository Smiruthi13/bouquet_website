import React, { useId } from 'react';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../../config/wrapping.config';

const INK = '#241C1A';
const STEM_GREEN = '#4E6E4F';
const LEAF_FILL = '#6F8F6B';
const LEAF_SHADOW = '#4D6B4A';

/**
 * Botanical Ink & Watercolour Flower Illustrations (100% original transparent vector art)
 * Inspired by botanical printmaking: soft pigment wash + layered organic petals + fine ink linework + attached stem & leaves.
 */
export const FlowerVector = ({
  id,
  color,
  washColor,
  scale = 1,
  withStem = true,
  className = '',
  style = {},
}) => {
  const uid = useId().replace(/:/g, '');
  const viewH = withStem ? 148 : 96;

  // Helpers for adaptive tints
  const main = color;
  const wash = washColor || color;

  const renderStem = (x = 55, topY = 74, curveX = 52) =>
    withStem ? (
      <g>
        <path
          d={`M ${x} ${topY} Q ${curveX} ${topY + 34} ${x} 145`}
          stroke={LEAF_SHADOW}
          strokeWidth="3.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M ${x} ${topY} Q ${curveX} ${topY + 34} ${x} 145`}
          stroke={STEM_GREEN}
          strokeWidth="2.1"
          fill="none"
          strokeLinecap="round"
        />
        {/* Attached botanical stem leaf */}
        <path
          d={`M ${x - 1} ${topY + 28} C ${x - 18} ${topY + 20} ${x - 24} ${topY + 34} ${x - 2} ${topY + 42} Z`}
          fill={LEAF_FILL}
          stroke={INK}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d={`M ${x - 2} ${topY + 36} Q ${x - 11} ${topY + 32} ${x - 17} ${topY + 29}`}
          stroke={INK}
          strokeWidth="0.7"
          fill="none"
        />
        <path
          d={`M ${x + 1} ${topY + 38} C ${x + 17} ${topY + 31} ${x + 21} ${topY + 44} ${x + 1} ${topY + 50} Z`}
          fill={LEAF_FILL}
          stroke={INK}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
      </g>
    ) : null;

  const wrapperProps = (w = 80, h = withStem ? 108 : 74) => ({
    viewBox: `0 0 110 ${viewH}`,
    width: w * scale,
    height: h * scale,
    className,
    style: {
      display: 'block',
      overflow: 'visible',
      filter: 'drop-shadow(0 5px 10px rgba(42, 26, 22, 0.14))',
      ...style,
    },
  });

  switch (id) {
    case 'rose': {
      const pMain = main || '#D64161';
      const pWash = wash || '#F6B8C4';
      return (
        <svg {...wrapperProps(80, withStem ? 108 : 76)}>
          <defs>
            <radialGradient id={`roseWash-${uid}`} cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor={pWash} stopOpacity="0.85" />
              <stop offset="70%" stopColor={pMain} stopOpacity="0.45" />
              <stop offset="100%" stopColor={pWash} stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`roseCenter-${uid}`} cx="45%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#FFF4F6" stopOpacity="0.85" />
              <stop offset="35%" stopColor={pMain} />
              <stop offset="100%" stopColor="#6D1229" />
            </radialGradient>
          </defs>
          {renderStem(55, 76, 51)}
          <g transform="translate(55, 48)">
            {/* Organic watercolour bleed halo */}
            <ellipse cx="-2" cy="1" rx="40" ry="37" fill={`url(#roseWash-${uid})`} />
            <ellipse cx="4" cy="-2" rx="34" ry="33" fill={pWash} opacity="0.45" />
            {/* Calyx green tips */}
            <path d="M-28 18 L-34 28 L-18 22 Z" fill={LEAF_FILL} stroke={INK} strokeWidth="1" />
            <path d="M26 18 L34 26 L18 23 Z" fill={LEAF_FILL} stroke={INK} strokeWidth="1" />
            {/* Outer cupped botanical petals */}
            <path
              d="M -32 -2 C -38 -20 -16 -34 2 -32 C 20 -36 38 -20 34 -1 C 38 18 22 33 0 32 C -22 33 -36 18 -32 -2 Z"
              fill={pMain}
              fillOpacity="0.84"
              stroke={INK}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Secondary overlapping rose lobes */}
            <path
              d="M -25 -6 C -26 -24 -6 -28 6 -23 C 22 -26 30 -10 25 6 C 24 22 8 27 -4 24 C -20 26 -29 10 -25 -6 Z"
              fill={pMain}
              stroke={INK}
              strokeWidth="1.35"
            />
            <path
              d="M -18 4 C -24 -10 -10 -20 4 -17 C 18 -19 22 -2 17 10 C 12 20 -10 20 -18 4 Z"
              fill={`url(#roseCenter-${uid})`}
              stroke={INK}
              strokeWidth="1.25"
            />
            {/* Hand-inked inner whorl curls */}
            <path
              d="M -10 -1 C -12 -11 2 -14 9 -7 C 14 -1 8 10 -2 10 C -11 10 -13 0 -6 -4 C 1 -7 6 -2 3 3"
              fill="none"
              stroke={INK}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path d="M -22 -14 Q -14 -20 -6 -17" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.65" />
            <path d="M 14 -17 Q 22 -12 24 -3" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.65" />
            <path d="M -18 16 Q -4 23 12 18" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.65" />
          </g>
        </svg>
      );
    }

    case 'peony': {
      const pMain = main || '#EA738D';
      const pWash = wash || '#FAD1DA';
      return (
        <svg {...wrapperProps(84, withStem ? 110 : 78)}>
          <defs>
            <radialGradient id={`peonyWash-${uid}`} cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor={pWash} stopOpacity="0.9" />
              <stop offset="75%" stopColor={pMain} stopOpacity="0.35" />
              <stop offset="100%" stopColor={pWash} stopOpacity="0" />
            </radialGradient>
          </defs>
          {renderStem(55, 76, 58)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="41" fill={`url(#peonyWash-${uid})`} />
            {/* Ruffled outermost petals */}
            <path
              d="M -35 4 C -40 -14 -24 -28 -8 -27 C 0 -35 18 -33 24 -22 C 39 -18 40 6 31 18 C 32 30 12 34 0 30 C -16 35 -36 22 -35 4 Z"
              fill={pWash}
              stroke={INK}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Cupped mid-tier peony petals */}
            <path
              d="M -26 0 C -28 -16 -12 -24 0 -19 C 12 -25 27 -16 25 2 C 26 18 10 26 0 21 C -14 26 -28 16 -26 0 Z"
              fill={pMain}
              fillOpacity="0.78"
              stroke={INK}
              strokeWidth="1.3"
            />
            <path
              d="M -19 4 C -20 -8 -8 -15 0 -11 C 10 -15 20 -6 18 5 C 16 17 -14 19 -19 4 Z"
              fill={pMain}
              stroke={INK}
              strokeWidth="1.25"
            />
            {/* Golden pollen heart */}
            <ellipse cx="0" cy="-1" rx="8" ry="6.5" fill="#F2B43A" stroke={INK} strokeWidth="1.15" />
            <circle cx="-3" cy="-2" r="1.1" fill={INK} opacity="0.7" />
            <circle cx="2.5" cy="-3" r="1.1" fill={INK} opacity="0.7" />
            <circle cx="1" cy="1.5" r="1.1" fill={INK} opacity="0.7" />
            {/* Delicate petal ink creases */}
            <path d="M -28 -6 Q -20 -12 -14 -8" fill="none" stroke={INK} strokeWidth="0.85" />
            <path d="M 28 -4 Q 20 -11 14 -7" fill="none" stroke={INK} strokeWidth="0.85" />
            <path d="M -12 22 Q 0 27 12 21" fill="none" stroke={INK} strokeWidth="0.85" />
          </g>
        </svg>
      );
    }

    case 'tulip': {
      const pMain = main || '#EB6440';
      const pWash = wash || '#FBC2B0';
      return (
        <svg {...wrapperProps(74, withStem ? 106 : 74)}>
          <defs>
            <linearGradient id={`tulipGrad-${uid}`} x1="0%" y1="100%" x2="10%" y2="0%">
              <stop offset="0%" stopColor={pMain} />
              <stop offset="70%" stopColor={pWash} />
              <stop offset="100%" stopColor="#FFF7F0" />
            </linearGradient>
          </defs>
          {renderStem(55, 74, 52)}
          {withStem && (
            <path
              d="M 55 112 C 74 96 76 74 62 66 C 64 82 60 98 55 112 Z"
              fill={LEAF_FILL}
              stroke={INK}
              strokeWidth="1.15"
            />
          )}
          <g transform="translate(55, 48)">
            <ellipse cx="0" cy="0" rx="28" ry="30" fill={pWash} opacity="0.4" />
            {/* Back central petal peak */}
            <path
              d="M -14 -12 C -10 -30 10 -30 14 -12 C 18 10 10 24 0 26 C -10 24 -18 10 -14 -12 Z"
              fill={pMain}
              stroke={INK}
              strokeWidth="1.35"
            />
            {/* Golden pollen dots peeking inside cup */}
            <circle cx="-4" cy="-16" r="1.4" fill="#F9CE56" stroke={INK} strokeWidth="0.6" />
            <circle cx="0" cy="-18" r="1.4" fill="#F9CE56" stroke={INK} strokeWidth="0.6" />
            <circle cx="4" cy="-16" r="1.4" fill="#F9CE56" stroke={INK} strokeWidth="0.6" />
            {/* Left overlapping tulip petal */}
            <path
              d="M -22 -4 C -24 -22 -8 -26 -1 -14 C 5 -2 4 22 0 26 C -15 24 -23 12 -22 -4 Z"
              fill={`url(#tulipGrad-${uid})`}
              stroke={INK}
              strokeWidth="1.4"
            />
            {/* Right overlapping tulip petal */}
            <path
              d="M 22 -4 C 24 -22 8 -26 1 -14 C -5 -2 -4 22 0 26 C 15 24 23 12 22 -4 Z"
              fill={pMain}
              fillOpacity="0.92"
              stroke={INK}
              strokeWidth="1.4"
            />
            <path d="M -12 -6 Q -6 10 -2 20" fill="none" stroke={INK} strokeWidth="0.85" opacity="0.6" />
            <path d="M 12 -5 Q 7 9 3 19" fill="none" stroke={INK} strokeWidth="0.85" opacity="0.6" />
          </g>
        </svg>
      );
    }

    case 'sunflower': {
      const pMain = main || '#F2B118';
      const pWash = wash || '#FCE394';
      return (
        <svg {...wrapperProps(86, withStem ? 112 : 80)}>
          <defs>
            <radialGradient id={`sunSeed-${uid}`} cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#7A4920" />
              <stop offset="70%" stopColor="#4F2B10" />
              <stop offset="100%" stopColor="#2F1707" />
            </radialGradient>
          </defs>
          {renderStem(55, 80, 52)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="42" fill={pWash} opacity="0.42" />
            {/* Back alternating ray petals */}
            {[...Array(14)].map((_, i) => (
              <path
                key={`b-${i}`}
                d="M -4.2 -16 L -3 -36 Q 0 -41 3 -36 L 4.2 -16 Z"
                fill="#E39712"
                stroke={INK}
                strokeWidth="1.05"
                transform={`rotate(${i * (360 / 14) + 12})`}
              />
            ))}
            {/* Front luminous ray petals */}
            {[...Array(14)].map((_, i) => (
              <path
                key={`f-${i}`}
                d="M -4.5 -15 L -2.8 -38 Q 0 -43 2.8 -38 L 4.5 -15 Z"
                fill={pMain}
                stroke={INK}
                strokeWidth="1.15"
                transform={`rotate(${i * (360 / 14)})`}
              />
            ))}
            {/* Textured botanical disc with cross-hatching */}
            <circle cx="0" cy="0" r="17.5" fill={`url(#sunSeed-${uid})`} stroke={INK} strokeWidth="1.45" />
            <circle cx="0" cy="0" r="12" fill="none" stroke="#BA7D32" strokeWidth="1" strokeDasharray="2 3" />
            <path d="M -8 -6 L 8 6 M -8 6 L 8 -6 M -10 0 L 10 0" stroke={INK} strokeWidth="0.7" opacity="0.45" />
          </g>
        </svg>
      );
    }

    case 'lily': {
      const pMain = main || '#7E72B5';
      const pWash = wash || '#D6D0EE';
      return (
        <svg {...wrapperProps(84, withStem ? 110 : 78)}>
          <defs>
            <linearGradient id={`lilyGrad-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={pMain} />
              <stop offset="72%" stopColor={pWash} />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          {renderStem(55, 76, 53)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="40" fill={pWash} opacity="0.42" />
            {/* 6 pointed star lily tepals */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <g key={i} transform={`rotate(${deg})`}>
                <path
                  d="M 0 0 C -11 -14 -10 -32 0 -40 C 10 -32 11 -14 0 0 Z"
                  fill={`url(#lilyGrad-${uid})`}
                  stroke={INK}
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
                <path d="M 0 -4 L 0 -31" stroke={INK} strokeWidth="0.75" opacity="0.45" />
              </g>
            ))}
            {/* Delicate freckle dots in throat */}
            <circle cx="0" cy="0" r="5" fill="#C9DF9A" stroke={INK} strokeWidth="0.9" />
            {[-28, -10, 12, 30].map((deg, idx) => (
              <g key={idx} transform={`rotate(${deg})`}>
                <path d="M 0 0 Q 2 -12 0 -21" stroke="#536E38" strokeWidth="1.2" fill="none" />
                <ellipse cx="0" cy="-22" rx="2.2" ry="3.8" fill="#8C421C" stroke={INK} strokeWidth="0.7" />
              </g>
            ))}
          </g>
        </svg>
      );
    }

    case 'daisy': {
      const pMain = main || '#FAF9F4';
      const pWash = wash || '#D8E3DF';
      return (
        <svg {...wrapperProps(74, withStem ? 106 : 74)}>
          {renderStem(55, 70, 52)}
          <g transform="translate(55, 46)">
            <circle cx="0" cy="0" r="33" fill={pWash} opacity="0.55" />
            {[...Array(16)].map((_, i) => (
              <path
                key={i}
                d="M -3 -8 C -4.2 -20 -3.2 -31 0 -33 C 3.2 -31 4.2 -20 3 -8 Z"
                fill={pMain}
                stroke={INK}
                strokeWidth="1.05"
                transform={`rotate(${i * 22.5})`}
              />
            ))}
            <circle cx="0" cy="0" r="9.5" fill="#E99F22" stroke={INK} strokeWidth="1.35" />
            <circle cx="-2.5" cy="-2.5" r="4" fill="#FAD25A" opacity="0.7" />
          </g>
        </svg>
      );
    }

    case 'gerbera': {
      const pMain = main || '#D84C8D';
      const pWash = wash || '#F7B7D4';
      return (
        <svg {...wrapperProps(80, withStem ? 108 : 76)}>
          {renderStem(55, 74, 52)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="38" fill={pWash} opacity="0.5" />
            {[...Array(20)].map((_, i) => (
              <path
                key={`g-out-${i}`}
                d="M -2.8 -10 L -3.4 -33 Q 0 -37 3.4 -33 L 2.8 -10 Z"
                fill={pMain}
                fillOpacity="0.9"
                stroke={INK}
                strokeWidth="1"
                transform={`rotate(${i * 18})`}
              />
            ))}
            {[...Array(14)].map((_, i) => (
              <path
                key={`g-in-${i}`}
                d="M -2.2 -8 L -2.6 -23 Q 0 -26 2.6 -23 L 2.2 -8 Z"
                fill={pWash}
                stroke={INK}
                strokeWidth="0.9"
                transform={`rotate(${i * (360 / 14) + 9})`}
              />
            ))}
            <circle cx="0" cy="0" r="10.5" fill="#462819" stroke={INK} strokeWidth="1.3" />
            <circle cx="0" cy="0" r="7" fill="none" stroke="#EBC14B" strokeWidth="1.6" strokeDasharray="1.8 2.2" />
          </g>
        </svg>
      );
    }

    case 'ranunculus': {
      const pMain = main || '#E64D4D';
      const pWash = wash || '#F9BABA';
      return (
        <svg {...wrapperProps(78, withStem ? 106 : 75)}>
          {renderStem(55, 73, 51)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="36" fill={pWash} opacity="0.55" />
            {/* Dense concentric paper-thin ranunculus petals */}
            <path
              d="M -31 2 C -32 -18 -14 -31 3 -30 C 20 -31 34 -16 32 3 C 33 21 15 31 -1 30 C -20 31 -32 19 -31 2 Z"
              fill={pMain}
              fillOpacity="0.88"
              stroke={INK}
              strokeWidth="1.35"
            />
            <path
              d="M -23 0 C -24 -15 -10 -23 2 -22 C 15 -23 25 -12 23 2 C 23 16 10 23 -1 22 C -15 22 -24 14 -23 0 Z"
              fill={pWash}
              fillOpacity="0.7"
              stroke={INK}
              strokeWidth="1.2"
            />
            <path
              d="M -15 0 C -16 -10 -6 -16 1 -15 C 10 -15 16 -7 15 1 C 15 11 6 15 -1 14 C -10 15 -16 8 -15 0 Z"
              fill={pMain}
              stroke={INK}
              strokeWidth="1.15"
            />
            <path
              d="M -7 -1 C -7 -7 2 -8 6 -3 C 8 2 2 8 -4 5 C -7 3 -4 -3 1 -2"
              fill="none"
              stroke={INK}
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );
    }

    case 'carnation': {
      const pMain = main || '#E99B83';
      const pWash = wash || '#FCE0D6';
      return (
        <svg {...wrapperProps(78, withStem ? 108 : 76)}>
          {renderStem(55, 76, 53)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="38" fill={pWash} opacity="0.65" />
            {/* Jagged serrated carnation pom */}
            <path
              d="M -32 4 L -29 -6 L -33 -14 L -23 -20 L -21 -30 L -11 -28 L -4 -35 L 5 -29 L 15 -33 L 19 -22 L 30 -20 L 28 -10 L 34 -2 L 28 8 L 31 18 L 20 22 L 15 30 L 4 27 L -5 32 L -14 26 L -24 27 L -26 16 L -34 10 Z"
              fill={pWash}
              stroke={INK}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M -21 2 L -20 -10 L -11 -18 L 0 -22 L 12 -18 L 20 -9 L 19 4 L 13 15 L 0 18 L -13 15 Z"
              fill={pMain}
              fillOpacity="0.8"
              stroke={INK}
              strokeWidth="1.15"
            />
            <path d="M -10 -4 Q 0 -12 10 -4 Q 6 6 -10 -4 Z" fill="none" stroke={INK} strokeWidth="1" />
          </g>
        </svg>
      );
    }

    case 'orchid': {
      const pMain = main || '#E8B7D4';
      const pWash = wash || '#F9E6F1';
      return (
        <svg {...wrapperProps(80, withStem ? 108 : 76)}>
          {renderStem(55, 76, 51)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="36" fill={pWash} opacity="0.55" />
            {/* Dorsal sepal */}
            <path d="M 0 -2 C -11 -16 -9 -32 0 -35 C 9 -32 11 -16 0 -2 Z" fill={pWash} stroke={INK} strokeWidth="1.3" />
            {/* Lower lateral sepals */}
            <path d="M -2 4 C -18 8 -26 24 -17 30 C -8 28 -2 18 -2 4 Z" fill={pWash} stroke={INK} strokeWidth="1.3" />
            <path d="M 2 4 C 18 8 26 24 17 30 C 8 28 2 18 2 4 Z" fill={pWash} stroke={INK} strokeWidth="1.3" />
            {/* Wide moth-orchid wings */}
            <path d="M -3 -2 C -18 -18 -36 -10 -33 6 C -28 18 -12 12 -3 -2 Z" fill={pMain} stroke={INK} strokeWidth="1.35" />
            <path d="M 3 -2 C 18 -18 36 -10 33 6 C 28 18 12 12 3 -2 Z" fill={pMain} stroke={INK} strokeWidth="1.35" />
            {/* Central labellum lip */}
            <path d="M -7 2 C -9 14 -3 20 0 21 C 3 20 9 14 7 2 Z" fill="#9E3F74" stroke={INK} strokeWidth="1.2" />
            <circle cx="0" cy="3" r="3" fill="#F6CA58" stroke={INK} strokeWidth="0.8" />
          </g>
        </svg>
      );
    }

    case 'lavender': {
      const pMain = main || '#8D77BE';
      const pWash = wash || '#D8CFF0';
      return (
        <svg {...wrapperProps(56, withStem ? 112 : 82)}>
          {withStem && (
            <path d="M 55 34 Q 53 90 55 145" stroke={LEAF_SHADOW} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          )}
          <g transform="translate(55, 42)">
            <ellipse cx="0" cy="-6" rx="16" ry="34" fill={pWash} opacity="0.55" />
            {[-28, -20, -12, -4, 4, 12, 20].map((yPos, idx) => (
              <g key={idx} transform={`translate(0, ${yPos})`}>
                <ellipse cx="-6.5" cy="0" rx="4.2" ry="3" fill={pMain} stroke={INK} strokeWidth="0.9" transform="rotate(-24 -6.5 0)" />
                <ellipse cx="6.5" cy="0" rx="4.2" ry="3" fill={pMain} stroke={INK} strokeWidth="0.9" transform="rotate(24 6.5 0)" />
                <circle cx="0" cy="-2" r="2.8" fill={pWash} stroke={INK} strokeWidth="0.85" />
              </g>
            ))}
          </g>
        </svg>
      );
    }

    case 'hydrangea': {
      const pMain = main || '#88A6D6';
      const pWash = wash || '#CFE0F7';
      return (
        <svg {...wrapperProps(84, withStem ? 110 : 78)}>
          {renderStem(55, 76, 53)}
          <g transform="translate(55, 47)">
            <circle cx="0" cy="0" r="39" fill={pWash} opacity="0.7" />
            {[
              { x: -16, y: -14, c: pMain },
              { x: 2, y: -19, c: pWash },
              { x: 18, y: -12, c: pMain },
              { x: -22, y: 2, c: pWash },
              { x: -5, y: -3, c: pMain },
              { x: 12, y: 2, c: pWash },
              { x: 23, y: 6, c: pMain },
              { x: -12, y: 16, c: pMain },
              { x: 6, y: 17, c: pMain },
            ].map((fl, i) => (
              <g key={i} transform={`translate(${fl.x}, ${fl.y}) rotate(${i * 15})`}>
                <ellipse cx="-5.5" cy="0" rx="5.2" ry="4" fill={fl.c} stroke={INK} strokeWidth="0.95" />
                <ellipse cx="5.5" cy="0" rx="5.2" ry="4" fill={fl.c} stroke={INK} strokeWidth="0.95" />
                <ellipse cx="0" cy="-5.5" rx="4" ry="5.2" fill={fl.c} stroke={INK} strokeWidth="0.95" />
                <ellipse cx="0" cy="5.5" rx="4" ry="5.2" fill={fl.c} stroke={INK} strokeWidth="0.95" />
                <circle cx="0" cy="0" r="1.6" fill="#FAF6E8" stroke={INK} strokeWidth="0.6" />
              </g>
            ))}
          </g>
        </svg>
      );
    }

    case 'chrysanthemum': {
      const pMain = main || '#E88A6B';
      const pWash = wash || '#FAD3C6';
      return (
        <svg {...wrapperProps(80, withStem ? 108 : 76)}>
          {renderStem(55, 74, 52)}
          <g transform="translate(55, 48)">
            <circle cx="0" cy="0" r="36" fill={pWash} opacity="0.6" />
            {[...Array(16)].map((_, i) => (
              <path
                key={`ch-o-${i}`}
                d="M -3 -8 C -4 -20 -3 -30 0 -32 C 3 -30 4 -20 3 -8 Z"
                fill={pMain}
                stroke={INK}
                strokeWidth="1"
                transform={`rotate(${i * 22.5})`}
              />
            ))}
            {[...Array(12)].map((_, i) => (
              <path
                key={`ch-m-${i}`}
                d="M -2.5 -5 C -3.5 -14 -2.5 -21 0 -22 C 2.5 -21 3.5 -14 2.5 -5 Z"
                fill={pWash}
                stroke={INK}
                strokeWidth="0.95"
                transform={`rotate(${i * 30 + 11})`}
              />
            ))}
            <circle cx="0" cy="0" r="6" fill="#D47451" stroke={INK} strokeWidth="1.1" />
          </g>
        </svg>
      );
    }

    case 'babys_breath':
    default: {
      const pWash = wash || '#DDE7DC';
      return (
        <svg {...wrapperProps(74, withStem ? 108 : 76)}>
          <g>
            <path d="M 55 46 Q 52 94 55 144" stroke={LEAF_SHADOW} strokeWidth="2.3" fill="none" strokeLinecap="round" />
            <path d="M 54 78 Q 36 60 25 40" stroke={STEM_GREEN} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M 55 70 Q 72 56 84 38" stroke={STEM_GREEN} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M 54 92 Q 38 82 28 65" stroke={STEM_GREEN} strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <path d="M 55 90 Q 72 80 82 62" stroke={STEM_GREEN} strokeWidth="1.4" fill="none" strokeLinecap="round" />
            {[
              { cx: 55, cy: 22 }, { cx: 36, cy: 28 }, { cx: 74, cy: 26 },
              { cx: 25, cy: 40 }, { cx: 84, cy: 38 }, { cx: 44, cy: 44 },
              { cx: 66, cy: 44 }, { cx: 28, cy: 65 }, { cx: 82, cy: 62 },
              { cx: 54, cy: 56 },
            ].map((pt, i) => (
              <g key={i} transform={`translate(${pt.cx}, ${pt.cy})`}>
                <circle cx="0" cy="0" r="8" fill={pWash} opacity="0.5" />
                {[0, 72, 144, 216, 288].map((deg, dIdx) => (
                  <ellipse
                    key={dIdx}
                    cx="0"
                    cy="-3.4"
                    rx="2.3"
                    ry="2.8"
                    fill="#FFFFFF"
                    stroke={INK}
                    strokeWidth="0.65"
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="1.4" fill="#EFE080" stroke={INK} strokeWidth="0.5" />
              </g>
            ))}
          </g>
        </svg>
      );
    }
  }
};

/**
 * 12 Distinct Botanical Ink & Watercolour Foliage Varieties
 */
export const FoliageVector = ({ id, color = '#5D7D63', scale = 1, className = '', style = {} }) => {
  const props = {
    viewBox: '0 0 120 190',
    width: 100 * scale,
    height: 158 * scale,
    className,
    style: {
      display: 'block',
      overflow: 'visible',
      filter: 'drop-shadow(0 5px 12px rgba(32, 48, 34, 0.16))',
      ...style,
    },
  };

  switch (id) {
    case 'monstera':
      return (
        <svg {...props}>
          <path d="M 60 66 Q 58 125 60 186" stroke={LEAF_SHADOW} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path
            d="M 60 18 C 36 20 18 44 22 64 L 40 62 L 24 75 C 23 92 32 104 46 106 L 36 116 C 46 124 56 118 60 96 C 64 118 74 124 84 116 L 74 106 C 88 104 97 92 96 75 L 80 62 L 98 64 C 102 44 84 20 60 18 Z"
            fill={color || '#2F5B39'}
            stroke={INK}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M 60 22 L 60 96" stroke={INK} strokeWidth="1.1" opacity="0.7" />
          <path d="M 60 44 Q 42 40 30 46 M 60 44 Q 78 40 90 46 M 60 72 Q 44 74 34 84 M 60 72 Q 76 74 86 84" stroke={INK} strokeWidth="0.9" fill="none" opacity="0.65" />
        </svg>
      );

    case 'fern':
      return (
        <svg {...props}>
          <path d="M 60 12 Q 56 98 60 186" stroke={LEAF_SHADOW} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          {[...Array(11)].map((_, i) => {
            const y = 24 + i * 12;
            const span = Math.sin(((i + 1) / 12) * Math.PI) * 38 + 8;
            return (
              <g key={i}>
                <path
                  d={`M 60 ${y} Q ${60 - span * 0.6} ${y - 6} ${60 - span} ${y + 3} Q ${60 - span * 0.5} ${y + 4} 60 ${y + 3} Z`}
                  fill={color}
                  stroke={INK}
                  strokeWidth="0.95"
                />
                <path
                  d={`M 60 ${y + 2} Q ${60 + span * 0.6} ${y - 4} ${60 + span} ${y + 5} Q ${60 + span * 0.5} ${y + 6} 60 ${y + 5} Z`}
                  fill={color}
                  stroke={INK}
                  strokeWidth="0.95"
                />
              </g>
            );
          })}
        </svg>
      );

    case 'rose_leaves':
      return (
        <svg {...props}>
          <path d="M 60 32 Q 58 110 60 186" stroke={LEAF_SHADOW} strokeWidth="3" fill="none" />
          {[
            { x: 34, y: 54, rot: -35 },
            { x: 86, y: 66, rot: 35 },
            { x: 32, y: 102, rot: -42 },
            { x: 88, y: 114, rot: 40 },
          ].map((leaf, i) => (
            <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot})`}>
              <path d="M 0 -20 C -14 -8 -14 10 0 18 C 14 10 14 -8 0 -20 Z" fill={color} stroke={INK} strokeWidth="1.2" />
              <path d="M 0 -17 L 0 16 M 0 -6 L -6 -10 M 0 2 L 6 -2" stroke={INK} strokeWidth="0.75" fill="none" />
            </g>
          ))}
        </svg>
      );

    case 'babys_breath_filler':
      return (
        <svg {...props}>
          <path d="M 60 40 L 60 185" stroke={LEAF_SHADOW} strokeWidth="2.4" />
          <path d="M 60 110 Q 32 82 22 44 M 60 95 Q 88 72 98 38 M 60 135 Q 34 114 20 88 M 60 130 Q 86 112 96 86" stroke={color} strokeWidth="1.6" fill="none" />
          {[
            [60, 26], [42, 34], [78, 30], [22, 44], [98, 38],
            [36, 62], [82, 58], [20, 88], [96, 86], [58, 72], [44, 96], [76, 94],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <circle cx="0" cy="0" r="6" fill="#FAF8F2" stroke={INK} strokeWidth="0.7" />
              <circle cx="-2.5" cy="-1.5" r="2.2" fill="#FFFFFF" />
              <circle cx="2.5" cy="1" r="2" fill="#FFFFFF" />
              <circle cx="0" cy="0" r="1.2" fill="#E8D882" />
            </g>
          ))}
        </svg>
      );

    case 'olive_leaves':
    case 'willow_leaves':
      return (
        <svg {...props}>
          <path d="M 60 14 Q 54 96 60 186" stroke={LEAF_SHADOW} strokeWidth="2.6" fill="none" />
          {[28, 50, 74, 98, 124].map((y, i) => (
            <g key={i}>
              <path
                d={`M 59 ${y} Q 34 ${y - 8} 20 ${y - 24} Q 42 ${y - 16} 59 ${y}`}
                fill={color}
                stroke={INK}
                strokeWidth="1.1"
              />
              <path
                d={`M 60 ${y + 8} Q 86 ${y} 100 ${y - 16} Q 78 ${y - 8} 60 ${y + 8}`}
                fill={color}
                stroke={INK}
                strokeWidth="1.1"
              />
            </g>
          ))}
        </svg>
      );

    case 'ivy':
      return (
        <svg {...props}>
          <path d="M 60 20 C 42 68 78 122 58 186" stroke={LEAF_SHADOW} strokeWidth="2.8" fill="none" />
          {[
            { x: 40, y: 42, r: -25 },
            { x: 78, y: 74, r: 22 },
            { x: 42, y: 112, r: -30 },
            { x: 74, y: 146, r: 18 },
          ].map((pt, i) => (
            <path
              key={i}
              d="M 0 -16 L -9 -7 L -16 -9 L -10 4 L 0 14 L 10 4 L 16 -9 L 9 -7 Z"
              fill={color}
              stroke={INK}
              strokeWidth="1.15"
              transform={`translate(${pt.x}, ${pt.y}) rotate(${pt.r})`}
            />
          ))}
        </svg>
      );

    case 'silver_dollar':
      return (
        <svg {...props}>
          <path d="M 60 22 Q 56 105 60 186" stroke={LEAF_SHADOW} strokeWidth="2.8" fill="none" />
          {[32, 62, 94, 128].map((y, i) => (
            <g key={i}>
              <circle cx="38" cy={y} r="15" fill={color} stroke={INK} strokeWidth="1.1" />
              <circle cx="82" cy={y + 10} r="14" fill={color} stroke={INK} strokeWidth="1.1" />
              <circle cx="38" cy={y} r="9" fill="#FFFFFF" opacity="0.14" />
            </g>
          ))}
        </svg>
      );

    case 'ruscus':
    case 'salal':
    case 'dusty_miller':
      return (
        <svg {...props}>
          <path d="M 60 18 Q 57 100 60 186" stroke={LEAF_SHADOW} strokeWidth="3" fill="none" />
          {[34, 64, 96, 130].map((y, i) => (
            <g key={i}>
              <path
                d={`M 59 ${y} C 36 ${y - 4} 22 ${y - 22} 28 ${y - 34} C 44 ${y - 30} 55 ${y - 14} 59 ${y} Z`}
                fill={color}
                stroke={INK}
                strokeWidth="1.15"
              />
              <path
                d={`M 61 ${y + 8} C 84 ${y + 4} 98 ${y - 14} 92 ${y - 26} C 76 ${y - 22} 65 ${y - 6} 61 ${y + 8} Z`}
                fill={color}
                stroke={INK}
                strokeWidth="1.15"
              />
            </g>
          ))}
        </svg>
      );

    case 'eucalyptus':
    default:
      return (
        <svg {...props}>
          <path d="M 60 16 Q 56 102 60 186" stroke={LEAF_SHADOW} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          {[
            { y: 28, rx: 12, ry: 10 },
            { y: 58, rx: 15, ry: 12 },
            { y: 92, rx: 17, ry: 13.5 },
            { y: 126, rx: 18, ry: 14 },
          ].map((n, i) => (
            <g key={i}>
              <ellipse cx="40" cy={n.y} rx={n.rx} ry={n.ry} fill={color} stroke={INK} strokeWidth="1.15" transform={`rotate(-22 40 ${n.y})`} />
              <ellipse cx="80" cy={n.y + 8} rx={n.rx} ry={n.ry} fill={color} stroke={INK} strokeWidth="1.15" transform={`rotate(22 80 ${n.y + 8})`} />
              <path d={`M 48 ${n.y + 3} L 32 ${n.y - 2}`} stroke={INK} strokeWidth="0.7" opacity="0.5" />
              <path d={`M 72 ${n.y + 10} L 88 ${n.y + 6}`} stroke={INK} strokeWidth="0.7" opacity="0.5" />
            </g>
          ))}
        </svg>
      );
  }
};

/**
 * Foreground interstitial foliage sprig (overlaps lower flower cluster edge so blooms feel nestled inside greenery)
 */
export const FoliageForegroundSprig = ({ color = '#4E6E4F', accent = '#6E8B78', scale = 1 }) => (
  <svg
    viewBox="0 0 220 95"
    width={220 * scale}
    height={95 * scale}
    style={{ display: 'block', overflow: 'visible', pointerEvents: 'none' }}
  >
    <path d="M 28 72 Q 60 44 108 62" stroke={LEAF_SHADOW} strokeWidth="2.4" fill="none" />
    <path d="M 192 70 Q 158 42 112 62" stroke={LEAF_SHADOW} strokeWidth="2.4" fill="none" />
    {/* Left slender leaves curling over front edge */}
    <path d="M 52 54 C 34 38 14 44 16 58 C 28 66 44 62 52 54 Z" fill={accent} stroke={INK} strokeWidth="1.15" />
    <path d="M 78 52 C 66 30 48 26 42 40 C 52 54 68 56 78 52 Z" fill={color} stroke={INK} strokeWidth="1.15" />
    {/* Right slender leaves curling over front edge */}
    <path d="M 168 54 C 186 38 206 44 204 58 C 192 66 176 62 168 54 Z" fill={accent} stroke={INK} strokeWidth="1.15" />
    <path d="M 142 52 C 154 30 172 26 178 40 C 168 54 152 56 142 52 Z" fill={color} stroke={INK} strokeWidth="1.15" />
  </svg>
);

/**
 * Dynamic Wrapping Paper Back Layer — honours all 12 WRAPPING_CONFIG styles
 */
export const WrappingBack = ({ wrappingId = 'classic_kraft', width = 320, height = 400 }) => {
  const uid = useId().replace(/:/g, '');
  const cfg = WRAPPING_CONFIG.find((w) => w.id === wrappingId) || WRAPPING_CONFIG[0];
  const isFrosted = cfg.pattern === 'frosted';

  return (
    <svg viewBox="0 0 320 400" width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <filter id={`wrapBackShad-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#2A1812" floodOpacity="0.16" />
        </filter>
        <pattern id={`newsPattern-${uid}`} width="40" height="24" patternUnits="userSpaceOnUse">
          <line x1="4" y1="6" x2="34" y2="6" stroke="#7A7060" strokeWidth="1.2" opacity="0.45" />
          <line x1="4" y1="12" x2="28" y2="12" stroke="#7A7060" strokeWidth="0.9" opacity="0.35" />
          <line x1="4" y1="18" x2="36" y2="18" stroke="#7A7060" strokeWidth="0.9" opacity="0.35" />
        </pattern>
        <pattern id={`floralToile-${uid}`} width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="4" fill="none" stroke="#857161" strokeWidth="0.8" opacity="0.38" />
          <path d="M 28 28 Q 34 22 38 28 Q 32 34 28 28 Z" fill="none" stroke="#857161" strokeWidth="0.8" opacity="0.38" />
        </pattern>
      </defs>

      {/* Outer high fold wings */}
      <path
        d="M 24 128 L 110 56 L 160 32 L 210 56 L 296 128 L 222 390 L 98 390 Z"
        fill={cfg.backColor}
        fillOpacity={isFrosted ? 0.42 : 1}
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
        filter={`url(#wrapBackShad-${uid})`}
      />

      {cfg.pattern === 'newsprint' && (
        <path
          d="M 24 128 L 110 56 L 160 32 L 210 56 L 296 128 L 222 390 L 98 390 Z"
          fill={`url(#newsPattern-${uid})`}
        />
      )}
      {cfg.pattern === 'floral' && (
        <path
          d="M 24 128 L 110 56 L 160 32 L 210 56 L 296 128 L 222 390 L 98 390 Z"
          fill={`url(#floralToile-${uid})`}
        />
      )}

      {/* Inner contrasting tissue sheet */}
      <path
        d="M 48 144 L 160 66 L 272 144 L 208 380 L 112 380 Z"
        fill={cfg.linerColor || '#FAF6EE'}
        fillOpacity={isFrosted ? 0.32 : 0.92}
        stroke={cfg.edgeColor}
        strokeWidth="1"
        strokeDasharray={isFrosted ? '3,3' : undefined}
      />
    </svg>
  );
};

/**
 * Dynamic Wrapping Paper Front Fold Layer — honours all 12 WRAPPING_CONFIG styles
 */
export const WrappingFront = ({ wrappingId = 'classic_kraft', width = 320, height = 400 }) => {
  const uid = useId().replace(/:/g, '');
  const cfg = WRAPPING_CONFIG.find((w) => w.id === wrappingId) || WRAPPING_CONFIG[0];
  const isFrosted = cfg.pattern === 'frosted';

  return (
    <svg viewBox="0 0 320 400" width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <filter id={`wrapFrontShad-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#241610" floodOpacity="0.18" />
        </filter>
        <linearGradient id={`frontSheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.06" />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity={cfg.pattern === 'satin' || isFrosted ? '0.36' : '0.18'} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Subtle inner stems visible through Frosted Vellum */}
      {isFrosted && (
        <g opacity="0.55">
          <line x1="148" y1="230" x2="156" y2="380" stroke="#4D6B4A" strokeWidth="3.2" />
          <line x1="160" y1="226" x2="160" y2="384" stroke="#3B5C3F" strokeWidth="3.5" />
          <line x1="172" y1="232" x2="164" y2="380" stroke="#5A7E58" strokeWidth="3" />
        </g>
      )}

      {/* Left diagonal cone fold */}
      <path
        d="M 54 222 Q 125 256 178 338 L 114 394 Z"
        fill={cfg.frontColor}
        fillOpacity={isFrosted ? 0.5 : 1}
        stroke={INK}
        strokeWidth="1.45"
        strokeLinejoin="round"
        filter={`url(#wrapFrontShad-${uid})`}
      />

      {/* Right overlapping front lapel */}
      <path
        d="M 266 222 Q 195 258 142 338 L 208 394 Z"
        fill={cfg.backColor}
        fillOpacity={isFrosted ? 0.45 : 0.96}
        stroke={INK}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />

      {/* Center lower wrap sheath */}
      <path
        d="M 88 265 Q 160 284 232 265 L 208 394 L 114 394 Z"
        fill={cfg.frontColor}
        fillOpacity={isFrosted ? 0.48 : 1}
        stroke={INK}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M 88 265 Q 160 284 232 265 L 208 394 L 114 394 Z"
        fill={`url(#frontSheen-${uid})`}
      />

      {/* Editorial print detail on Paris Gazette or Botanical Toile */}
      {cfg.pattern === 'newsprint' && (
        <g opacity="0.45" stroke="#4A4236" strokeWidth="1.1">
          <line x1="122" y1="296" x2="196" y2="296" />
          <line x1="124" y1="306" x2="188" y2="306" />
          <line x1="126" y1="316" x2="194" y2="316" />
          <line x1="128" y1="326" x2="178" y2="326" />
        </g>
      )}
      {cfg.pattern === 'floral' && (
        <g opacity="0.42" stroke="#6E5A4C" strokeWidth="1" fill="none">
          <circle cx="144" cy="306" r="6" />
          <circle cx="176" cy="318" r="5" />
          <path d="M 150 306 Q 162 296 170 318" />
        </g>
      )}
    </svg>
  );
};

/**
 * Dynamic Hand-Tied Ribbon & Bow — honours all 6 RIBBONS_CONFIG styles
 */
export const RibbonBow = ({ ribbonId = 'satin_blush', scale = 1 }) => {
  const rib = RIBBONS_CONFIG.find((r) => r.id === ribbonId) || RIBBONS_CONFIG[0];
  const isTwine = rib.style === 'twine';

  return (
    <svg
      viewBox="0 0 150 125"
      width={145 * scale}
      height={120 * scale}
      style={{
        display: 'block',
        overflow: 'visible',
        filter: 'drop-shadow(0 5px 10px rgba(36, 24, 20, 0.2))',
      }}
    >
      {/* Waistband cinch strap around cone */}
      <path
        d="M 28 45 Q 75 56 122 45"
        stroke={rib.color}
        strokeWidth={isTwine ? '4' : '11'}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 28 45 Q 75 56 122 45"
        stroke={INK}
        strokeWidth="1.2"
        fill="none"
      />

      {/* Draped tails */}
      <path
        d="M 62 56 Q 42 86 24 114"
        stroke={rib.dark}
        strokeWidth={isTwine ? '4.5' : '12'}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 62 56 Q 42 86 24 114"
        stroke={rib.color}
        strokeWidth={isTwine ? '3' : '9'}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 88 56 Q 108 86 126 114"
        stroke={rib.dark}
        strokeWidth={isTwine ? '4.5' : '12'}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 88 56 Q 108 86 126 114"
        stroke={rib.color}
        strokeWidth={isTwine ? '3' : '9'}
        strokeLinecap="round"
        fill="none"
      />

      {/* Left & Right Bow Loops */}
      <path
        d="M 75 50 C 42 20 12 34 24 56 C 36 74 68 56 75 50 Z"
        fill={rib.color}
        stroke={INK}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M 75 50 C 108 20 138 34 126 56 C 114 74 82 56 75 50 Z"
        fill={rib.color}
        stroke={INK}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Highlight folds */}
      <path d="M 32 45 Q 50 40 65 49" stroke={rib.highlight} strokeWidth="2" fill="none" opacity="0.65" />
      <path d="M 118 45 Q 100 40 85 49" stroke={rib.highlight} strokeWidth="2" fill="none" opacity="0.65" />

      {/* Center Knot */}
      <rect x="65" y="40" width="20" height="20" rx="8" fill={rib.dark} stroke={INK} strokeWidth="1.35" />
      <circle cx="72" cy="47" r="3" fill={rib.highlight} opacity="0.55" />
    </svg>
  );
};
