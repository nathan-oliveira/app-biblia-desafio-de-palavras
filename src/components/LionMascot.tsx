import { useState } from 'react';

interface LionMascotProps {
  mood?: 'idle' | 'happy' | 'sad';
  ringPct?: number;
  size?: number;
}

export default function LionMascot({
  mood = 'idle',
  ringPct = 60,
  size = 96,
}: LionMascotProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (Math.min(100, Math.max(0, ringPct)) / 100) * circumference;

  const ringColor =
    mood === 'happy' ? '#34d399' : mood === 'sad' ? '#f87171' : '#f5c451';

  return (
    <div
      className={`mascot-wrap mascot-${mood}`}
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
      }}
    >
      {/* Anel circular de progresso/energia */}
      <svg
        width={size}
        height={size}
        style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="rgba(255,255,255,0.1)"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth={4.5}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.35s ease, stroke 0.25s ease' }}
        />
      </svg>

      {!imgFailed ? (
        <img
          src="./assets/mascot.png"
          alt="Mascote"
          className="mascot-svg"
          style={{ width: size * 0.76, height: size * 0.76, objectFit: 'contain' }}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <svg
          viewBox="0 0 120 120"
          width={size * 0.8}
          height={size * 0.8}
          className="mascot-svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="furGrad" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffd166" />
              <stop offset="65%" stopColor="#f59e2d" />
              <stop offset="100%" stopColor="#cf6f13" />
            </radialGradient>
            <radialGradient id="maneGrad" cx="45%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#e06d24" />
              <stop offset="70%" stopColor="#b5440e" />
              <stop offset="100%" stopColor="#7d2b06" />
            </radialGradient>
            <linearGradient id="crownGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe58f" />
              <stop offset="100%" stopColor="#d48806" />
            </linearGradient>
          </defs>

          {/* Sombra no chão */}
          <ellipse cx="60" cy="109" rx="22" ry="4.5" fill="rgba(0,0,0,0.22)" />

          {/* Corpo fofinho e perninhas */}
          <rect x="43" y="88" width="13" height="19" rx="6.5" fill="url(#furGrad)" />
          <rect x="64" y="88" width="13" height="19" rx="6.5" fill="url(#furGrad)" />
          <ellipse cx="49.5" cy="106" rx="8" ry="4.5" fill="#f7b249" />
          <ellipse cx="70.5" cy="106" rx="8" ry="4.5" fill="#f7b249" />

          {/* Tronco e barriguinha creme */}
          <ellipse cx="60" cy="83" rx="19" ry="18" fill="url(#furGrad)" />
          <ellipse cx="60" cy="84" rx="11.5" ry="12" fill="#fff4dd" />

          {/* Bracinhos */}
          <ellipse
            cx={mood === 'happy' ? 35 : 38}
            cy={mood === 'happy' ? 72 : 80}
            rx="6"
            ry="11"
            transform={mood === 'happy' ? 'rotate(-42 35 72)' : 'rotate(24 38 80)'}
            fill="url(#furGrad)"
          />
          <ellipse
            cx={mood === 'happy' ? 85 : 82}
            cy={mood === 'happy' ? 72 : 80}
            rx="6"
            ry="11"
            transform={mood === 'happy' ? 'rotate(42 85 72)' : 'rotate(-24 82 80)'}
            fill="url(#furGrad)"
          />

          {/* Juba fofa em camadas */}
          <circle cx="60" cy="48" r="29" fill="url(#maneGrad)" />
          <circle cx="37" cy="36" r="10" fill="url(#maneGrad)" />
          <circle cx="83" cy="36" r="10" fill="url(#maneGrad)" />
          <circle cx="33" cy="52" r="10" fill="url(#maneGrad)" />
          <circle cx="87" cy="52" r="10" fill="url(#maneGrad)" />
          <circle cx="44" cy="67" r="10" fill="url(#maneGrad)" />
          <circle cx="76" cy="67" r="10" fill="url(#maneGrad)" />

          {/* Orelhinhas redondas */}
          <circle cx="38" cy="28" r="8" fill="#f59e2d" />
          <circle cx="38" cy="28" r="4.2" fill="#9c4215" />
          <circle cx="82" cy="28" r="8" fill="#f59e2d" />
          <circle cx="82" cy="28" r="4.2" fill="#9c4215" />

          {/* Coroa pequenina e arredondada encaixada entre as orelhas */}
          <path
            d="M49 23 L48 13 Q50 10 53 13 L56 17 L59 11 Q60 9 61 11 L64 17 L67 13 Q70 10 72 13 L71 23 Z"
            fill="url(#crownGrad)"
            stroke="#9c6224"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="11.5" r="1.8" fill="#ffe58f" />
          <circle cx="60" cy="9.5" r="2" fill="#ffe58f" />
          <circle cx="70" cy="11.5" r="1.8" fill="#ffe58f" />

          {/* Rosto arredondado */}
          <ellipse cx="60" cy="48" rx="20.5" ry="19" fill="url(#furGrad)" />

          {/* Bochechas rosadas */}
          <ellipse cx="45" cy="53" rx="3.5" ry="2" fill="#f07148" opacity="0.45" />
          <ellipse cx="75" cy="53" rx="3.5" ry="2" fill="#f07148" opacity="0.45" />

          {/* Sobrancelhas expressivas */}
          <path d="M46 38 Q50 36 53 38" stroke="#6b3410" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M67 38 Q70 36 74 38" stroke="#6b3410" strokeWidth="1.8" fill="none" strokeLinecap="round" />

          {/* Olhos grandes com brilho cartoon */}
          {mood === 'happy' ? (
            <>
              <path d="M46 46 Q50 40 54 46" stroke="#2c1808" strokeWidth="2.8" fill="none" strokeLinecap="round" />
              <path d="M66 46 Q70 40 74 46" stroke="#2c1808" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="50" cy="46" rx="4.4" ry="5" fill="#231409" />
              <ellipse cx="70" cy="46" rx="4.4" ry="5" fill="#231409" />
              <circle cx="51.5" cy="44" r="1.7" fill="#ffffff" />
              <circle cx="71.5" cy="44" r="1.7" fill="#ffffff" />
              <circle cx="48.8" cy="47.8" r="0.8" fill="#ffffff" opacity="0.7" />
              <circle cx="68.8" cy="47.8" r="0.8" fill="#ffffff" opacity="0.7" />
            </>
          )}

          {/* Focinho branco fofo */}
          <ellipse cx="60" cy="55.5" rx="9.5" ry="7" fill="#fff6e5" />
          <path d="M56.5 52 Q60 50.5 63.5 52 Q60 55.5 56.5 52 Z" fill="#3b1d0c" />
          {mood === 'sad' ? (
            <path d="M55.5 59 Q60 56 64.5 59" stroke="#4a2511" strokeWidth="2" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M55.5 56.5 Q60 60.5 64.5 56.5" stroke="#4a2511" strokeWidth="2" fill="none" strokeLinecap="round" />
          )}
        </svg>
      )}
    </div>
  );
}
