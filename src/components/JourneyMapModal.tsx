import { Check, Compass, Lock, Play, X } from 'lucide-react';
import { useState } from 'react';
import { BIBLICAL_CITIES, getCityForPhase, MAP_CHAPTERS } from '../data/journeyMapData';
import { PlayerProgress } from '../types/game';
import LionMascot from './LionMascot';

interface JourneyMapModalProps {
  progress: PlayerProgress;
  onPlayFromMap: () => void;
  onClose: () => void;
}

export default function JourneyMapModal({
  progress,
  onPlayFromMap,
  onClose,
}: JourneyMapModalProps) {
  const currentCity = getCityForPhase(progress.faseAtual);
  const [selectedChapter, setSelectedChapter] = useState<1 | 2 | 3>(currentCity.mapChapter);

  const citiesInChapter = BIBLICAL_CITIES.filter((c) => c.mapChapter === selectedChapter);
  const completedCitiesCount = BIBLICAL_CITIES.filter(
    (c) => progress.maiorFaseAlcancada > c.endPhase
  ).length;
  const activeChapterInfo = MAP_CHAPTERS.find((m) => m.id === selectedChapter)!;

  // Coordenadas SVG (viewBox 0 0 400 940) para desenhar o caminho pontilhado entre as 10 cidades
  const pathPoints = citiesInChapter.map((c) => ({
    x: c.x * 4,
    y: c.y,
  }));

  const pathD = pathPoints
    .map((pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = pathPoints[idx - 1];
      const midY = (prev.y + pt.y) / 2;
      return `C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" style={{ padding: 0 }}>
      <div
        className="modal-card"
        style={{
          maxWidth: '480px',
          height: '100dvh',
          maxHeight: '100dvh',
          borderRadius: 0,
          padding: 0,
          gap: 0,
        }}
      >
        {/* Barra Superior estilo "O Caminho" */}
        <div
          style={{
            padding: '14px 16px',
            borderBottom: '1px solid var(--border-glow)',
            background: 'var(--bg-card)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            zIndex: 3,
          }}
        >
          <div className="row-between">
            <div className="row-center">
              <button className="icon-circle-btn" onClick={onClose} aria-label="Voltar">
                <X size={18} />
              </button>
              <div>
                <div className="row-center">
                  <Compass size={18} color="var(--gold)" />
                  <h2 style={{ margin: 0, fontSize: '1.08em' }}>O Caminho</h2>
                </div>
                <span className="muted" style={{ fontSize: '0.78em' }}>
                  {activeChapterInfo.title}
                </span>
              </div>
            </div>

            <span className="hud-pill hud-pill-gold tabular" style={{ fontSize: '0.78em' }}>
              {completedCitiesCount} de {BIBLICAL_CITIES.length} cidades
            </span>
          </div>

          <div className="grid-3">
            {MAP_CHAPTERS.map((chap) => (
              <button
                key={chap.id}
                className={`btn ${selectedChapter === chap.id ? 'btn-gold' : 'btn-secondary'}`}
                style={{ padding: '7px 6px', fontSize: '0.76em', borderRadius: 10 }}
                onClick={() => setSelectedChapter(chap.id)}
              >
                Mapa {chap.id === 1 ? 'I' : chap.id === 2 ? 'II' : 'III'}
              </button>
            ))}
          </div>
        </div>

        {/* Área Rolável do Mapa Ilustrado */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            overflowY: 'auto',
            background: '#d8c394',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '940px' }}>
            {/* Terreno ilustrado estilo pergaminho antigo + mar Mediterrâneo */}
            <svg
              viewBox="0 0 400 940"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              <defs>
                <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e6d4a7" />
                  <stop offset="50%" stopColor="#d9c18e" />
                  <stop offset="100%" stopColor="#cbb07a" />
                </linearGradient>
                <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f7485" />
                  <stop offset="50%" stopColor="#3b5e70" />
                  <stop offset="100%" stopColor="#496e7d" />
                </linearGradient>
              </defs>

              <rect width="400" height="940" fill="url(#landGrad)" />

              {/* Mar / Rio serpenteante */}
              <path
                d="M 140 0 C 260 140, 290 290, 210 440 C 130 590, 230 740, 145 940 L 0 940 L 0 0 Z"
                fill="url(#seaGrad)"
                opacity="0.82"
              />
              {/* Costa arenosa */}
              <path
                d="M 140 0 C 260 140, 290 290, 210 440 C 130 590, 230 740, 145 940"
                fill="none"
                stroke="#f2e4bd"
                strokeWidth="12"
                opacity="0.65"
              />
              {/* Colinas e relevos estilizados */}
              <ellipse cx="320" cy="210" rx="68" ry="34" fill="#b79b64" opacity="0.45" />
              <ellipse cx="85" cy="460" rx="58" ry="30" fill="#a88c55" opacity="0.4" />
              <ellipse cx="305" cy="690" rx="75" ry="38" fill="#b79b64" opacity="0.45" />

              {/* Barquinhos simples no mar */}
              <path d="M 92 280 L 116 280 L 110 288 L 98 288 Z" fill="#6b4423" />
              <path d="M 104 264 L 114 278 L 104 278 Z" fill="#fff7e2" />
              <path d="M 150 610 L 174 610 L 168 618 L 156 618 Z" fill="#6b4423" />
              <path d="M 162 594 L 172 608 L 162 608 Z" fill="#fff7e2" />

              {/* Trilha pontilhada conectando as cidades */}
              <path
                d={pathD}
                fill="none"
                stroke="#4a3419"
                strokeWidth="7"
                strokeDasharray="12 10"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d={pathD}
                fill="none"
                stroke="#fff4d2"
                strokeWidth="4"
                strokeDasharray="12 10"
                strokeLinecap="round"
              />
            </svg>

            {/* Nós das Cidades */}
            {citiesInChapter.map((city) => {
              const isCompleted = progress.maiorFaseAlcancada > city.endPhase;
              const isCurrent = city.id === currentCity.id;
              const isUnlocked = progress.maiorFaseAlcancada >= city.startPhase;

              return (
                <div
                  key={city.id}
                  style={{
                    position: 'absolute',
                    left: `${city.x}%`,
                    top: `${city.y}px`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 5,
                    zIndex: isCurrent ? 4 : 2,
                  }}
                >
                  {isCurrent && (
                    <button
                      className="btn btn-gold btn-cta-shimmer"
                      onClick={() => {
                        onClose();
                        onPlayFromMap();
                      }}
                      style={{
                        padding: '5px 10px',
                        fontSize: '0.72em',
                        borderRadius: 999,
                        whiteSpace: 'nowrap',
                        marginBottom: 2,
                      }}
                    >
                      <Play size={12} /> CONTINUAR AQUI
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (isCurrent) {
                        onClose();
                        onPlayFromMap();
                      }
                    }}
                    aria-label={city.name}
                    style={{
                      width: isCurrent ? 54 : 36,
                      height: isCurrent ? 54 : 36,
                      padding: 0,
                      borderRadius: '50%',
                      border: isCurrent
                        ? 'none'
                        : isCompleted
                        ? '2px solid #f5c451'
                        : '2px solid rgba(255,255,255,0.45)',
                      background: isCurrent
                        ? 'rgba(36, 26, 16, 0.85)'
                        : isCompleted
                        ? '#1f7a4c'
                        : isUnlocked
                        ? '#3b2d1f'
                        : '#2e2923',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.85em',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: isCurrent ? 'pointer' : 'default',
                      boxShadow: isCurrent
                        ? '0 0 0 5px rgba(245, 196, 81, 0.35), 0 6px 16px rgba(0,0,0,0.4)'
                        : '0 4px 10px rgba(0,0,0,0.35)',
                    }}
                  >
                    {isCompleted ? (
                      <Check size={16} />
                    ) : isCurrent ? (
                      <LionMascot mood="happy" ringPct={100} size={54} />
                    ) : isUnlocked ? (
                      city.order
                    ) : (
                      <Lock size={14} />
                    )}
                  </button>

                  <div
                    style={{
                      background: isCurrent ? '#241a10' : 'rgba(255, 252, 245, 0.94)',
                      color: isCurrent ? '#ffe08a' : '#241a10',
                      border: isCurrent
                        ? '1.5px solid #f5c451'
                        : '1px solid rgba(124, 83, 40, 0.35)',
                      borderRadius: 10,
                      padding: '3px 9px',
                      textAlign: 'center',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.78em' }}>{city.name}</div>
                    <div style={{ fontSize: '0.66em', opacity: 0.78 }}>
                      Fases {city.startPhase}–{city.endPhase}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
