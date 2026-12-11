import {
  Settings,
  ShieldCheck,
} from 'lucide-react';
import {
  MAX_PRESENTES_DIA,
  PRESENTE_HOME_MOEDAS,
} from '../data/gameConfig';
import { getCityForPhase } from '../data/journeyMapData';
import { PlayerProgress } from '../types/game';
import { getNextRank, getRankById, isSpecialPhase } from '../utils/rankLogic';
import {
  BibleBookIcon,
  CalendarGoldIcon,
  CoinIcon,
  CompassGoldIcon,
  GiftBoxIcon,
  MapPinGoldIcon,
  PlayBadgeIcon,
  ReviewCyanIcon,
  RibbonMedalIcon,
  SparkleStarIcon,
  StreakFlameIcon,
  TrophyGoldIcon,
} from './GameIcons';
import RankEmblem from './RankEmblem';
import { getLocalizedCityName, t } from '../i18n';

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
  const locale = progress.configuracoes.idioma;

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
          aria-label={t(locale, 'home.settings')}
        >
          <Settings size={19} />
        </button>
      </header>

      <div
        style={{
          textAlign: 'center',
          padding: '6px 10px 4px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 7,
        }}
      >
        <div
          className="row-center"
          style={{
            justifyContent: 'center',
            gap: 10,
            filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.55))',
          }}
        >
          <BibleBookIcon size={27} />
          <h1
            className="title-gold"
            style={{
              margin: 0,
              fontSize: '1.34em',
              letterSpacing: '-0.01em',
              lineHeight: 1.15,
            }}
          >
            {t(locale, 'home.appName')}
          </h1>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            maxWidth: 320,
          }}
        >
          <span
            style={{
              flex: 1,
              height: 1,
              background: 'linear-gradient(90deg, transparent, var(--border-glow))',
            }}
          />
          <span
            className="badge badge-gold"
            style={{
              fontSize: '0.7em',
              fontWeight: 800,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              padding: '3px 11px',
              background: 'rgba(18, 16, 32, 0.72)',
            }}
          >
            <SparkleStarIcon size={12} /> {t(locale, 'home.plus900')}
          </span>
          <span
            style={{
              flex: 1,
              height: 1,
              background: 'linear-gradient(90deg, var(--border-glow), transparent)',
            }}
          />
        </div>
      </div>

      <section data-tour="rank" className="card card-hero" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
              <strong className="display-serif" style={{ fontSize: '1.12em' }}>{rank.tituloCompletoKey ? `${t(locale, rank.tituloCompletoKey)} ${rank.divisao}` : rank.tituloCompleto}</strong>
              {isInvicto && (
                <span className="badge badge-gold">
                  <ShieldCheck size={13} /> {t(locale, 'home.invincible')}
                </span>
              )}
            </div>
            <div className="muted tabular" style={{ marginTop: 4 }}>
              <strong className="text-gold">{progress.pontosPatente}</strong> {t(locale, 'home.points')}
              {nextRank ? ` • ${t(locale, 'home.missingPoints', { points: Math.max(0, nextRank.minPontos - progress.pontosPatente) })}` : ` • ${t(locale, 'home.maxRank')}`}
            </div>
            <div className="progress-bar-track" style={{ marginTop: 8 }}>
              <div className="progress-bar-fill" style={{ width: `${rankProgressPct}%` }} />
            </div>
          </div>
        </div>

        <div className="metrics-strip tabular">
          <div className="metric-item">
            <span className="metric-value text-gold">{progress.faseAtual}</span>
            <span className="metric-label">{t(locale, 'home.phase')}</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">{accuracy}%</span>
            <span className="metric-label">{t(locale, 'home.accuracy')}</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">{progress.streakAtual}</span>
            <span className="metric-label">{t(locale, 'home.streak')}</span>
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          data-tour="play"
          className={`btn ${specialNext ? 'btn-gold' : 'btn-primary'} btn-cta-shimmer btn-full`}
          onClick={onStartQuiz}
          style={{ padding: '15px 16px', fontSize: '1.08em' }}
        >
          {specialNext ? <SparkleStarIcon size={20} /> : <PlayBadgeIcon size={22} dark />}
          <span className="display-serif">
            {t(locale, 'home.playPhase', { phase: progress.faseAtual })}
            {specialNext ? ` • ${t(locale, 'home.special')}` : ''}
          </span>
        </button>

        <button
          data-tour="map"
          className="btn btn-secondary btn-full"
          onClick={onOpenMap}
          style={{ padding: '11px 14px', fontSize: '0.92em' }}
        >
          <MapPinGoldIcon size={19} />
          <span>
            {t(locale, 'home.path')} • <span className="text-gold">{getLocalizedCityName(locale, currentCity.id)}</span>
          </span>
        </button>
      </div>

      <section data-tour="daily" className="card" style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div className="row-between">
          <div className="row-center">
            <CalendarGoldIcon size={19} />
            <strong className="display-serif" style={{ fontSize: '1.02em' }}>{t(locale, 'home.dailyChallenge')}</strong>
          </div>
          <span className="muted tabular" style={{ fontSize: '0.84em' }}>
            <strong className="text-gold">{progress.desafioDiario.diasSeguidos}</strong> {t(locale, 'home.daysInRow')}
          </span>
        </div>
        <div className="row-between" style={{ gap: 10 }}>
          <p className="muted" style={{ margin: 0, flex: 1, fontSize: '0.84em' }}>
            {progress.desafioDiario.concluidoHoje ? (
              t(locale, 'home.completedToday')
            ) : (
              <>
                {t(locale, 'home.extraCoinsToday', { coins: 40 })}
              </>
            )}
          </p>
          <button
            className="btn btn-secondary"
            onClick={onOpenDaily}
            style={{ padding: '8px 14px', fontSize: '0.86em', whiteSpace: 'nowrap', borderColor: 'var(--border-glow)' }}
          >
            {progress.desafioDiario.concluidoHoje ? t(locale, 'home.extra') : t(locale, 'home.play')}
          </button>
        </div>
      </section>

      <button
        className="btn btn-secondary btn-full"
        onClick={onClaimHomeGift}
        disabled={giftsRemaining <= 0 || giftBusy}
        style={{ padding: '11px 14px', fontSize: '0.9em', borderColor: 'var(--border-glow)' }}
      >
        <GiftBoxIcon size={19} />
        {giftsRemaining > 0 ? (
          <span>
            {t(locale, 'home.gift')}: <span className="text-gold">+{PRESENTE_HOME_MOEDAS} {t(locale, 'home.coins')}</span> ({giftsRemaining}/{MAX_PRESENTES_DIA})
          </span>
        ) : (
          t(locale, 'home.giftsUsed')
        )}
      </button>

      <nav data-tour="dock" className="bottom-dock" aria-label={t(locale, 'home.mainMenu')}>
        <button data-tour="dock-map" className="dock-btn" onClick={onOpenMap}>
          <span className="dock-icon-wrap">
            <CompassGoldIcon size={21} />
          </span>
          <span>{t(locale, 'home.map')}</span>
        </button>
        <button data-tour="dock-ranks" className="dock-btn" onClick={onOpenRanks}>
          <span className="dock-icon-wrap">
            <TrophyGoldIcon size={21} />
          </span>
          <span>{t(locale, 'home.ranks')}</span>
        </button>
        <button data-tour="dock-achievements" className="dock-btn" onClick={onOpenAchievements}>
          <span className="dock-count tabular">{progress.conquistasDesbloqueadas.length}/5</span>
          <span className="dock-icon-wrap">
            <RibbonMedalIcon size={21} />
          </span>
          <span>{t(locale, 'home.achievements')}</span>
        </button>
        <button data-tour="dock-review" className="dock-btn" onClick={onOpenReviewErrors}>
          <span className="dock-count tabular text-cyan">{progress.errosRecentesIds.length}</span>
          <span className="dock-icon-wrap cyan">
            <ReviewCyanIcon size={21} />
          </span>
          <span>{t(locale, 'home.review')}</span>
        </button>
      </nav>
    </>
  );
}
