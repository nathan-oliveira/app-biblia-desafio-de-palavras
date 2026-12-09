import { LandmarkType } from '../data/journeyMapData';

export function MapLandmark({
  type,
  cx,
  cy,
}: {
  type: LandmarkType;
  cx: number;
  cy: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Sombra da construção no terreno */}
      <ellipse cx="0" cy="14" rx="28" ry="11" fill="rgba(58, 40, 18, 0.25)" />

      {type === 'island' && (
        <>
          <ellipse cx="0" cy="6" rx="34" ry="16" fill="#d9be82" stroke="#f5e6bf" strokeWidth="2" />
          <ellipse cx="0" cy="4" rx="22" ry="10" fill="#7c9a56" />
          <rect x="-8" y="-8" width="16" height="12" rx="2" fill="#efe2c4" stroke="#6b4b28" strokeWidth="1" />
          <polygon points="-10,-8 0,-16 10,-8" fill="#b4532a" />
        </>
      )}

      {type === 'temple' && (
        <>
          <rect x="-22" y="-2" width="44" height="14" rx="2" fill="#e6d6b5" stroke="#6b4b28" strokeWidth="1.2" />
          <rect x="-18" y="-12" width="6" height="12" fill="#f7ecd2" />
          <rect x="-6" y="-12" width="6" height="12" fill="#f7ecd2" />
          <rect x="6" y="-12" width="6" height="12" fill="#f7ecd2" />
          <rect x="14" y="-12" width="4" height="12" fill="#f7ecd2" />
          <polygon points="-24,-12 0,-26 24,-12" fill="#c98a2c" stroke="#6b4b28" strokeWidth="1.2" />
        </>
      )}

      {type === 'colosseum' && (
        <>
          <ellipse cx="0" cy="2" rx="28" ry="14" fill="#d9c39a" stroke="#6b4b28" strokeWidth="1.3" />
          <path d="M-26 2 L-26 -14 Q0 -24 26 -14 L26 2" fill="#e8d6b3" stroke="#6b4b28" strokeWidth="1.2" />
          <rect x="-18" y="-10" width="6" height="8" rx="3" fill="#4f3820" />
          <rect x="-3" y="-12" width="6" height="9" rx="3" fill="#4f3820" />
          <rect x="12" y="-10" width="6" height="8" rx="3" fill="#4f3820" />
        </>
      )}

      {type === 'walled_city' && (
        <>
          <rect x="-24" y="-10" width="48" height="20" rx="2" fill="#d8c094" stroke="#6b4b28" strokeWidth="1.2" />
          <rect x="-26" y="-16" width="12" height="24" rx="1" fill="#cbb080" stroke="#6b4b28" strokeWidth="1.2" />
          <rect x="14" y="-16" width="12" height="24" rx="1" fill="#cbb080" stroke="#6b4b28" strokeWidth="1.2" />
          <path d="M-6 10 L-6 0 A6 6 0 0 1 6 0 L6 10 Z" fill="#4a3219" />
        </>
      )}

      {type === 'mountain' && (
        <>
          <polygon points="-28,12 -4,-20 18,12" fill="#9a7d50" stroke="#5e4726" strokeWidth="1.2" />
          <polygon points="-6,12 12,-14 30,12" fill="#b49564" stroke="#5e4726" strokeWidth="1.2" />
          <polygon points="-8,-14 -4,-20 1,-13" fill="#fff3d6" opacity="0.7" />
        </>
      )}

      {type === 'village' && (
        <>
          <rect x="-20" y="-4" width="16" height="14" rx="1.5" fill="#f2e4c7" stroke="#6b4b28" strokeWidth="1.1" />
          <polygon points="-22,-4 -12,-13 -2,-4" fill="#b85c38" />
          <rect x="2" y="-8" width="18" height="18" rx="1.5" fill="#e8d6b3" stroke="#6b4b28" strokeWidth="1.1" />
          <polygon points="0,-8 11,-18 22,-8" fill="#c98a2c" />
        </>
      )}
    </g>
  );
}
