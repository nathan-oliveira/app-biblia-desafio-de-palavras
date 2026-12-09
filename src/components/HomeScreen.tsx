import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  Gift,
  MapPin,
  Play,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  MAX_PRESENTES_DIA,
  PRESENTE_HOME_MOEDAS,
} from '../data/gameConfig';
import { getCityForPhase } from '../data/journeyMapData';
import { PlayerProgress } from '../types/game';
import { getNextRank, getRankById, isSpecialPhase } from '../utils/rankLogic';
import { CoinIcon, StreakFlameIcon } from './GameIcons';
import RankEmblem from './RankEmblem';

interface HomeScreenProps {
  progress: PlayerProgress;
  onStartQuiz: () => void;
  onOpenMap: () => void;
  onOpenDaily: () => void;
  onOpenRanks: () => void;
  onOpenAchievements: () => void;
  onOpenReviewErrors: () => void;
  onOpenSettings: () => void;
  onClaimHomeGift: () => void;
  giftBusy: boolean;
}

export default function HomeScreen({
  progress,
  onStartQuiz,
  onOpenMap,
  onOpenDaily,
  onOpenRanks,
  onOpenAchievements,
  onOpenReviewErrors,
  onOpenSettings,
  onClaimHomeGift,
  giftBusy,
}: HomeScreenProps) {
  const rank = getRankById(progress.patenteAtualId);
  const nextRank = getNextRank(progress.patenteAtualId);
  const isInvicto = progress.patentesInvictasIds.includes(rank.id);
  const giftsRemaining = Math.max(0, MAX_PRESENTES_DIA - progress.presenteDiario.usosHoje);
  const specialNext = isSpecialPhase(progress.faseAtual);
  const currentCity = getCityForPhase(progress.faseAtual);

  let rankProgressPct = 100;
  if (nextRank) {
    const span = nextRank.minPontos - rank.minPontos;
    const current = Math.max(0, progress.pontosPatente - rank.minPontos);
    rankProgressPct = Math.min(100, Math.round((current / span) * 100));
  }

  const accuracy =
    progress.estatisticas.totalRespondidas > 0
      ? Math.round(
          (progress.estatisticas.totalAcertos / progress.estatisticas.totalRespondidas) * 100
        )
      : 0;

  return (
    <>
      <header className="row-between">
        <div className="row-center">
          <div className="hud-pill hud-pill-gold tabular">
            <CoinIcon size={17} />
            <span>{progress.moedasSabedoria}</span>
          </div>
          <div className="hud-pill tabular">
            <StreakFlameIcon size={16} />
            <span>{progress.streakAtual}</span>
          </div>
        </div>

        <button
          className="icon-circle-btn"
          onClick={onOpenSettings}
          aria-label="Configurações"
        >
          <Settings size={19} />
        </button>
      </header>

      <div style={{ textAlign: 'center', padding: '2px 0' }}>
        <div className="row-center" style={{ justifyContent: 'center' }}>
          <BookOpen size={20} color="var(--gold)" />
          <h1 style={{ margin: 0, fontSize: '1.22em', letterSpacing: '-0.01em' }}>
            Bíblia: Desafio de Palavras
          </h1>
        </div>
        <span className="chip-upper">Edição Offline • +900 Fases</span>
      </div>

      <section className="card card-hero" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="row-center" style={{ gap: '14px' }}>
          <RankEmblem
            tier={rank.tier}
            color={rank.corBadge}
            size={68}
            progressPct={rankProgressPct}
            showRing
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="row-center" style={{ flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1.08em' }}>{rank.tituloCompleto}</strong>
              {isInvicto && (
                <span className="badge badge-gold">
                  <ShieldCheck size={13} /> Invicto
                </span>
              )}
            </div>
            <div className="muted tabular" style={{ marginTop: 4 }}>
              <strong>{progress.pontosPatente}</strong> pts
              {nextRank ? ` • faltam ${Math.max(0, nextRank.minPontos - progress.pontosPatente)} pts` : ' • Patente Máxima!'}
            </div>
            <div className="progress-bar-track" style={{ marginTop: 8 }}>
              <div className="progress-bar-fill" style={{ width: `${rankProgressPct}%` }} />
            </div>
          </div>
        </div>

        <div className="metrics-strip tabular">
          <div className="metric-item">
            <span className="metric-value">{progress.faseAtual}</span>
            <span className="metric-label">Fase Atual</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">{accuracy}%</span>
            <span className="metric-label">Precisão</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">{progress.streakAtual}</span>
            <span className="metric-label">Sequência</span>
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          className={`btn ${specialNext ? 'btn-gold' : 'btn-primary'} btn-cta-shimmer btn-full`}
          onClick={onStartQuiz}
          style={{ padding: '16px', fontSize: '1.08em' }}
        >
          {specialNext ? <Sparkles size={20} /> : <Play size={20} />}
          Jogar Fase {progress.faseAtual}
          {specialNext ? ' • Especial (2x)' : ''}
        </button>

        <button
          className="btn btn-secondary btn-full"
          onClick={onOpenMap}
          style={{ padding: '11px 14px', fontSize: '0.92em' }}
        >
          <MapPin size={17} color="var(--gold)" />
          <span>O Caminho • {currentCity.name}</span>
        </button>
      </div>

      <section className="card" style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div className="row-between">
          <div className="row-center">
            <Calendar size={17} color="var(--gold)" />
            <strong>Desafio Diário</strong>
          </div>
          <span className="muted tabular">
            {progress.desafioDiario.diasSeguidos} dia(s) seguido(s)
          </span>
        </div>
        <div className="row-between" style={{ gap: 10 }}>
          <p className="muted" style={{ margin: 0, flex: 1, fontSize: '0.84em' }}>
            {progress.desafioDiario.concluidoHoje
              ? 'Concluído hoje! Jogue uma rodada extra.'
              : 'Ganhe +40 moedas extras hoje.'}
          </p>
          <button
            className="btn btn-secondary"
            onClick={onOpenDaily}
            style={{ padding: '8px 14px', fontSize: '0.86em', whiteSpace: 'nowrap' }}
          >
            {progress.desafioDiario.concluidoHoje ? 'Extra' : 'Jogar'}
          </button>
        </div>
      </section>

      <button
        className="btn btn-secondary btn-full"
        onClick={onClaimHomeGift}
        disabled={giftsRemaining <= 0 || giftBusy}
        style={{ padding: '11px 14px', fontSize: '0.9em', borderColor: 'var(--border-glow)' }}
      >
        <Gift size={17} color="var(--gold)" />
        {giftsRemaining > 0
          ? `Presente: +${PRESENTE_HOME_MOEDAS} Moedas (${giftsRemaining}/${MAX_PRESENTES_DIA})`
          : 'Presentes diários esgotados por hoje'}
      </button>

      <nav className="bottom-dock" aria-label="Menu principal">
        <button className="dock-btn" onClick={onOpenMap}>
          <Compass size={20} color="var(--gold)" />
          <span>Mapa</span>
        </button>
        <button className="dock-btn" onClick={onOpenRanks}>
          <Trophy size={20} color="var(--gold)" />
          <span>Patentes</span>
        </button>
        <button className="dock-btn" onClick={onOpenAchievements}>
          <span className="dock-count tabular">{progress.conquistasDesbloqueadas.length}/5</span>
          <Award size={20} color="var(--gold)" />
          <span>Conquistas</span>
        </button>
        <button className="dock-btn" onClick={onOpenReviewErrors}>
          <span className="dock-count tabular">{progress.errosRecentesIds.length}</span>
          <RotateCcw size={20} color="var(--cyan)" />
          <span>Revisão</span>
        </button>
      </nav>
    </>
  );
}
