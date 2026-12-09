import { useState } from 'react';
import { ThemeMode } from '../types/game';

interface BiblicalBackdropProps {
  sceneSeed: number;
  tema: ThemeMode;
}

const SCENE_COUNT = 6;

const PARTICLES = [
  { left: '12%', size: 6, duration: '11s', delay: '0s' },
  { left: '28%', size: 4, duration: '14s', delay: '2s' },
  { left: '46%', size: 7, duration: '12s', delay: '4s' },
  { left: '64%', size: 5, duration: '15s', delay: '1s' },
  { left: '80%', size: 6, duration: '13s', delay: '3s' },
  { left: '91%', size: 4, duration: '10s', delay: '5s' },
];

export default function BiblicalBackdrop({ sceneSeed, tema }: BiblicalBackdropProps) {
  const sceneIndex = Math.abs(sceneSeed) % SCENE_COUNT;
  const [imgFailed, setImgFailed] = useState<Record<number, boolean>>({});
  const customSrc = `./assets/scenes/scene_${sceneIndex}.jpg`;

  const isDark = tema === 'escuro';

  return (
    <div className="biblical-backdrop" aria-hidden="true">
      {/* Camada ilustrada vetorial (funciona 100% offline, estilo cartoon suave) */}
      <SceneIllustration index={sceneIndex} isDark={isDark} />

      {/* Camada opcional: se existir public/assets/scenes/scene_X.jpg, sobrepõe automaticamente */}
      {!imgFailed[sceneIndex] && (
        <img
          src={customSrc}
          alt=""
          className="biblical-backdrop-img"
          onError={() => setImgFailed((prev) => ({ ...prev, [sceneIndex]: true }))}
        />
      )}

      {/* Feixes de luz celestial + partículas douradas sutis */}
      <div className="celestial-beams" />
      <div className="celestial-particles">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="particle-dot"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Véu de contraste equilibrado para valorizar a ilustração e manter leitura nítida */}
      <div
        className="biblical-backdrop-scrim"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(9,11,20,0.42) 0%, rgba(15,13,30,0.62) 55%, rgba(9,11,20,0.82) 100%)'
            : 'linear-gradient(180deg, rgba(247,241,227,0.36) 0%, rgba(247,241,227,0.54) 55%, rgba(239,230,210,0.74) 100%)',
        }}
      />
    </div>
  );
}

function SceneIllustration({ index, isDark }: { index: number; isDark: boolean }) {
  switch (index) {
    case 0:
      // Rio Jordão & Pomba (Batismo)
      return (
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="biblical-backdrop-svg">
          <defs>
            <linearGradient id="sky0" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? '#243b2f' : '#d8e9b8'} />
              <stop offset="55%" stopColor={isDark ? '#1d322b' : '#f4dfa8'} />
              <stop offset="100%" stopColor={isDark ? '#14262e' : '#7ea8a2'} />
            </linearGradient>
            <radialGradient id="sun0" cx="50%" cy="22%" r="45%">
              <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#fff4c4" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="800" fill="url(#sky0)" />
          <circle cx="200" cy="180" r="190" fill="url(#sun0)" />
          {/* Folhagem lateral */}
          <path d="M0 0 C90 90 70 230 0 340 Z" fill={isDark ? '#182b20' : '#5f7f46'} opacity="0.55" />
          <path d="M400 0 C310 110 340 260 400 370 Z" fill={isDark ? '#182b20' : '#4f6d3a'} opacity="0.5" />
          {/* Águas do Jordão */}
          <path d="M0 530 Q120 500 220 530 T400 520 L400 800 L0 800 Z" fill={isDark ? '#1a3c47' : '#5d8f8b'} />
          <path d="M40 595 Q150 580 260 595" stroke="#fff6d6" strokeWidth="3" fill="none" opacity="0.45" />
          <path d="M110 645 Q230 630 340 645" stroke="#fff6d6" strokeWidth="2.5" fill="none" opacity="0.35" />
          {/* Silhueta estilizada de Jesus no rio */}
          <circle cx="200" cy="430" r="24" fill="#f2d6b3" />
          <path d="M180 415 C180 398 220 398 220 415 C224 432 222 448 214 452 L186 452 C178 448 176 432 180 415 Z" fill="#5a3821" />
          <circle cx="200" cy="432" r="15" fill="#f2d6b3" />
          <path d="M162 470 Q200 454 238 470 L252 560 L148 560 Z" fill="#f7f2e7" />
          <path d="M174 472 L222 556 L206 560 L164 480 Z" fill="#b44332" opacity="0.88" />
          {/* Pomba branca */}
          <path d="M182 220 Q200 200 218 220 Q200 215 182 220 Z" fill="#ffffff" opacity="0.9" />
        </svg>
      );

    case 1:
      // Sermão no Monte (Pôr do sol dourado)
      return (
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="biblical-backdrop-svg">
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? '#2a1d35' : '#f3c178'} />
              <stop offset="60%" stopColor={isDark ? '#3d2838' : '#f7dda4'} />
              <stop offset="100%" stopColor={isDark ? '#1e2724' : '#96a86e'} />
            </linearGradient>
          </defs>
          <rect width="400" height="800" fill="url(#sky1)" />
          <circle cx="200" cy="240" r="95" fill="#fff3c2" opacity="0.65" />
          <path d="M0 540 Q140 460 280 510 T400 490 L400 800 L0 800 Z" fill={isDark ? '#243025' : '#798f54'} />
          <path d="M0 620 Q200 560 400 630 L400 800 L0 800 Z" fill={isDark ? '#1b241c' : '#5e733e'} />
          {/* Jesus ensinando no monte */}
          <circle cx="200" cy="435" r="14" fill="#f2d6b3" />
          <path d="M185 432 C185 415 215 415 215 432 L212 448 L188 448 Z" fill="#5b3a22" />
          <path d="M170 462 Q200 450 230 462 L240 560 L160 560 Z" fill="#fbf6eb" />
          <path d="M174 466 L220 558 L206 560 L166 474 Z" fill="#b44332" />
        </svg>
      );

    case 2:
      // Templo & Vitral de Luz com Bíblia Aberta
      return (
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="biblical-backdrop-svg">
          <rect width="400" height="800" fill={isDark ? '#211c28' : '#d6c19e'} />
          {/* Arco da janela */}
          <path d="M120 340 L120 150 A80 80 0 0 1 280 150 L280 340 Z" fill="#fff6d6" opacity="0.85" />
          <path d="M200 70 L200 340 M120 200 L280 200" stroke={isDark ? '#3a3044' : '#9c835e'} strokeWidth="6" />
          {/* Feixe de luz */}
          <polygon points="120,340 280,340 370,720 30,720" fill="#fff2bd" opacity="0.22" />
          {/* Mesa e Bíblia aberta */}
          <rect x="70" y="610" width="260" height="18" rx="6" fill={isDark ? '#3e2b1d' : '#7a5230'} />
          <path d="M140 595 Q170 580 200 595 Q230 580 260 595 L260 612 L140 612 Z" fill="#fffdf6" stroke="#c9921a" strokeWidth="2" />
        </svg>
      );

    case 3:
      // Jardim da Criação & Arco-íris
      return (
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="biblical-backdrop-svg">
          <rect width="400" height="800" fill={isDark ? '#18242e' : '#bfe2e8'} />
          <path d="M-20 320 A220 220 0 0 1 420 320" stroke="#e67e22" strokeWidth="14" fill="none" opacity="0.32" />
          <path d="M-5 332 A205 205 0 0 1 405 332" stroke="#f1c40f" strokeWidth="12" fill="none" opacity="0.32" />
          <path d="M10 344 A190 190 0 0 1 390 344" stroke="#2ecc71" strokeWidth="12" fill="none" opacity="0.28" />
          <path d="M0 570 Q200 510 400 570 L400 800 L0 800 Z" fill={isDark ? '#1f3323' : '#7cb56b'} />
          {/* Árvore da Vida */}
          <rect x="184" y="420" width="32" height="170" rx="8" fill="#6f4827" />
          <circle cx="200" cy="370" r="88" fill={isDark ? '#274d2e' : '#4d8b46'} />
          <circle cx="155" cy="395" r="55" fill={isDark ? '#2e5936' : '#5ea155'} />
          <circle cx="245" cy="395" r="55" fill={isDark ? '#2e5936' : '#5ea155'} />
          <circle cx="175" cy="350" r="7" fill="#f1c40f" />
          <circle cx="222" cy="365" r="7" fill="#e67e22" />
          <circle cx="200" cy="395" r="7" fill="#f1c40f" />
        </svg>
      );

    case 4:
      // Mar da Galileia (Barco sob estrelas)
      return (
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="biblical-backdrop-svg">
          <defs>
            <linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141e30" />
              <stop offset="65%" stopColor="#243b55" />
              <stop offset="100%" stopColor="#1a3347" />
            </linearGradient>
          </defs>
          <rect width="400" height="800" fill="url(#sky4)" />
          <circle cx="80" cy="120" r="2.5" fill="#fff6d6" />
          <circle cx="170" cy="85" r="2" fill="#fff6d6" />
          <circle cx="290" cy="140" r="3" fill="#fff6d6" />
          <circle cx="330" cy="210" r="2" fill="#fff6d6" />
          <circle cx="260" cy="200" r="38" fill="#fef3c7" opacity="0.88" />
          {/* Mar */}
          <path d="M0 540 Q100 525 200 540 T400 540 L400 800 L0 800 Z" fill="#183d59" />
          {/* Barco */}
          <path d="M125 530 L275 530 L250 568 L150 568 Z" fill="#6b4226" />
          <line x1="200" y1="430" x2="200" y2="530" stroke="#4f301b" strokeWidth="6" />
          <path d="M203 435 L255 515 L203 515 Z" fill="#f5ead4" opacity="0.92" />
        </svg>
      );

    default:
      // Comunhão / Pão & Luz Dourada
      return (
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="biblical-backdrop-svg">
          <rect width="400" height="800" fill={isDark ? '#241a18' : '#e6d3b3'} />
          <circle cx="200" cy="290" r="150" fill="#ffd98a" opacity="0.35" />
          <rect x="40" y="590" width="320" height="22" rx="6" fill="#704523" />
          {/* Cálice e Pão */}
          <ellipse cx="165" cy="582" rx="28" ry="12" fill="#d99a4e" />
          <path d="M235 552 L255 552 L250 572 L240 572 Z" fill="#d4af37" />
          <rect x="243" y="572" width="4" height="14" fill="#d4af37" />
          <ellipse cx="245" cy="588" rx="12" ry="4" fill="#d4af37" />
          {/* Silhueta acolhedora */}
          <circle cx="200" cy="430" r="16" fill="#f2d6b3" />
          <path d="M184 426 C184 408 216 408 216 426 L213 444 L187 444 Z" fill="#5a3821" />
          <path d="M164 464 Q200 448 236 464 L248 590 L152 590 Z" fill="#faf4e8" />
          <path d="M168 468 L224 588 L208 590 L160 476 Z" fill="#b44332" />
        </svg>
      );
  }
}
