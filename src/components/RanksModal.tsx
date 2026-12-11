import { ShieldCheck } from 'lucide-react';
import { RANK_TIERS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';
import { TrophyGoldIcon } from './GameIcons';
import MenuGuideCard, { TourCloseButton } from './MenuGuideCard';
import RankEmblem from './RankEmblem';
import { AppLocale, getRankVisual, t } from '../i18n';

interface RanksModalProps {
  progress: PlayerProgress;
  locale: AppLocale;
  showGuide: boolean;
  highlightClose?: boolean;
  onDismissGuide: () => void;
  onClose: () => void;
}

export default function RanksModal({
  progress,
  locale,
  showGuide,
  highlightClose = false,
  onDismissGuide,
  onClose,
}: RanksModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <div className="row-center">
            <TrophyGoldIcon size={22} />
            <h2 className="title-gold" style={{ margin: 0, fontSize: '1.14em' }}>{t(locale, 'ranks.title')}</h2>
          </div>
          <TourCloseButton onClick={onClose} highlight={highlightClose} ariaLabel={t(locale, 'common.close')} />
        </div>

        <p className="muted" style={{ margin: 0 }}>
          {t(locale, 'ranks.currentPoints', { points: progress.pontosPatente })}
          {' '}{t(locale, 'ranks.protection')}
        </p>

        {showGuide && (
          <MenuGuideCard
            locale={locale}
            icon={<TrophyGoldIcon size={20} />}
            title={t(locale, 'ranks.guideTitle')}
            tips={[
              t(locale, 'ranks.guide1'),
              t(locale, 'ranks.guide2'),
              t(locale, 'ranks.guide3'),
            ]}
            onDismiss={onDismissGuide}
          />
        )}

        <div className="rank-timeline">
          {RANK_TIERS.map((r) => {
            const isCurrent = r.id === progress.patenteAtualId;
            const isInvicto = progress.patentesInvictasIds.includes(r.id);
            return (
              <div key={r.id} className="rank-timeline-node">
                <span
                  className="rank-timeline-dot"
                  style={{ background: isCurrent ? r.corBadge : 'var(--border-glow)' }}
                />
                <div
                  className="card"
                  style={{
                    padding: '10px 12px',
                    borderColor: isCurrent ? r.corBadge : 'var(--border)',
                    borderWidth: isCurrent ? '2px' : '1px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <RankEmblem tier={r.tier} color={r.corBadge} size={40} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="row-between">
                      <div className="row-center" style={{ flexWrap: 'wrap' }}>
                        <strong>{r.tituloCompletoKey ? `${t(locale, r.tituloCompletoKey)} ${r.divisao}` : r.tituloCompleto}</strong>
                        {isCurrent && <span className="badge badge-success">{t(locale, 'ranks.current')}</span>}
                        {isInvicto && (
                          <span className="badge badge-gold">
                            <ShieldCheck size={13} /> {t(locale, 'ranks.invincible')}
                          </span>
                        )}
                      </div>
                      <span className="muted tabular">
                        {r.maxPontos !== null ? `${r.minPontos}–${r.maxPontos}` : `${r.minPontos}+`}
                      </span>
                    </div>
                    <div className="muted" style={{ marginTop: 2, fontSize: '0.78em' }}>
                      {r.visualKey ? t(locale, r.visualKey) : getRankVisual(locale, r.id)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
