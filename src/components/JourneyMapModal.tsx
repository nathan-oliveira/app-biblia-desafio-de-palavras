import { Check, Compass, Lock, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  BIBLICAL_CITIES,
  BiblicalCity,
  getCityForPhase,
  MAP_CHAPTERS,
} from '../data/journeyMapData';
import { PlayerProgress } from '../types/game';
import LionMascot from './LionMascot';
import { MapLandmark } from './MapLandmark';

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
  const [previewCity, setPreviewCity] = useState<BiblicalCity | null>(null);
  const [mapImgFailed, setMapImgFailed] = useState<Record<number, boolean>>({});
  const currentCityRef = useRef<HTMLDivElement | null>(null);

  const citiesInChapter = BIBLICAL_CITIES.filter((c) => c.mapChapter === selectedChapter);
  const completedCitiesCount = BIBLICAL_CITIES.filter(
    (c) => progress.maiorFaseAlcancada > c.endPhase
  ).length;
  const activeChapterInfo = MAP_CHAPTERS.find((m) => m.id === selectedChapter)!;

  useEffect(() => {
    if (selectedChapter === currentCity.mapChapter && currentCityRef.current) {
      currentCityRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [selectedChapter, currentCity.mapChapter]);

  // Coordenadas fixas em viewBox 400 x 900 para alinhar 100% com aspect-ratio
  const pathPoints = citiesInChapter.map((c) => ({
    x: c.xPct * 4,
    y: c.yPct * 9,
  }));

  const pathD = pathPoints
    .map((pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = pathPoints[idx - 1];
      const midY = (prev.y + pt.y) / 2;
      return `C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  const customMapSrc = `./assets/maps/mapa_${selectedChapter}.jpg`;
  const hasCustomImage = !mapImgFailed[selectedChapter];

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
          position: 'relative',
        }}
      >
        {/* Barra Superior */}
        <div
          style={{
            padding: '12px 16px',
            borderBottom: '1px solid var(--border-glow)',
            background: 'var(--bg-card)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            zIndex: 5,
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
                onClick={() => {
                  setPreviewCity(null);
                  setSelectedChapter(chap.id);
                }}
              >
                {chap.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Área Rolável com Aspect Ratio Fixo (400 / 900) para nunca desalinhar */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            overflowY: 'auto',
            background: '#d8c394',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '400 / 900',
            }}
          >
            {/* Imagem opcional em public/assets/maps/mapa_X.jpg */}
            {hasCustomImage && (
              <img
                src={customMapSrc}
                alt={activeChapterInfo.title}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
                onError={() => setMapImgFailed((prev) => ({ ...prev, [selectedChapter]: true }))}
              />
            )}

            {/* SVG Proporcional (Terreno + Marcos Arquitetônicos Alinhados + Trilha) */}
            <svg
              viewBox="0 0 400 900"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              {!hasCustomImage && (
                <>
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

                  <rect width="400" height="900" fill="url(#landGrad)" />
                  <path
                    d="M 140 0 C 260 130, 290 275, 210 420 C 130 565, 230 710, 145 900 L 0 900 L 0 0 Z"
                    fill="url(#seaGrad)"
                    opacity="0.82"
                  />
                  <path
                    d="M 140 0 C 260 130, 290 275, 210 420 C 130 565, 230 710, 145 900"
                    fill="none"
                    stroke="#f2e4bd"
                    strokeWidth="11"
                    opacity="0.65"
                  />
                </>
              )}

              {/* Trilha pontilhada ligando as coordenadas exatas */}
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

              {/* Cenário arquitetônico desenhado exatamente embaixo de cada pino */}
              {!hasCustomImage &&
                citiesInChapter.map((city) => (
                  <MapLandmark
                    key={city.id}
                    type={city.landmarkType}
                    cx={city.xPct * 4}
                    cy={city.yPct * 9}
                  />
                ))}
            </svg>

            {/* Pinos e Rótulos das Cidades (em porcentagem %) */}
            {citiesInChapter.map((city) => {
              const isCompleted = progress.maiorFaseAlcancada > city.endPhase;
              const isCurrent = city.id === currentCity.id;
              const isUnlocked = progress.maiorFaseAlcancada >= city.startPhase;

              return (
                <div
                  key={city.id}
                  ref={isCurrent ? currentCityRef : undefined}
                  style={{
                    position: 'absolute',
                    left: `${city.xPct}%`,
                    top: `${city.yPct}%`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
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
                      } else {
                        setPreviewCity(city);
                      }
                    }}
                    aria-label={city.name}
                    style={{
                      width: isCurrent ? 54 : 34,
                      height: isCurrent ? 54 : 34,
                      padding: 0,
                      borderRadius: '50%',
                      border: isCurrent
                        ? 'none'
                        : isCompleted
                        ? '2px solid #f5c451'
                        : '2px solid rgba(255,255,255,0.55)',
                      background: isCurrent
                        ? 'rgba(36, 26, 16, 0.86)'
                        : isCompleted
                        ? '#1f7a4c'
                        : isUnlocked
                        ? '#3b2d1f'
                        : '#2e2923',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.82em',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: isCurrent
                        ? '0 0 0 5px rgba(245, 196, 81, 0.35), 0 6px 16px rgba(0,0,0,0.4)'
                        : '0 4px 10px rgba(0,0,0,0.35)',
                    }}
                  >
                    {isCompleted ? (
                      <Check size={15} />
                    ) : isCurrent ? (
                      <LionMascot mood="happy" ringPct={100} size={54} />
                    ) : isUnlocked ? (
                      city.order
                    ) : (
                      <Lock size={13} />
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
                      padding: '2px 8px',
                      textAlign: 'center',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.76em' }}>{city.name}</div>
                    <div style={{ fontSize: '0.64em', opacity: 0.78 }}>
                      Fases {city.startPhase}–{city.endPhase}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Preview flutuante ao clicar em qualquer cidade */}
        {previewCity && (
          <div
            className="card"
            style={{
              position: 'absolute',
              left: 14,
              right: 76,
              bottom: 16,
              padding: '12px 14px',
              zIndex: 6,
            }}
          >
            <div className="row-between">
              <strong>
                {previewCity.order}. {previewCity.name}
              </strong>
              <button
                className="icon-circle-btn"
                style={{ width: 28, height: 28 }}
                onClick={() => setPreviewCity(null)}
              >
                <X size={14} />
              </button>
            </div>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.82em' }}>
              {previewCity.subtitle} • Fases {previewCity.startPhase}–{previewCity.endPhase}
            </p>
          </div>
        )}

        {/* Botão Flutuante rápido no canto inferior direito */}
        <button
          className="btn btn-gold btn-cta-shimmer"
          onClick={() => {
            onClose();
            onPlayFromMap();
          }}
          aria-label="Jogar fase atual"
          style={{
            position: 'absolute',
            right: 16,
            bottom: 16,
            width: 52,
            height: 52,
            borderRadius: '50%',
            padding: 0,
            zIndex: 6,
          }}
        >
          <Play size={22} />
        </button>
      </div>
    </div>
  );
}
