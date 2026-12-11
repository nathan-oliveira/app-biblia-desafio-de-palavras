import { CheckCircle2, Film } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';
import { RibbonMedalIcon } from './GameIcons';
import MenuGuideCard, { TourCloseButton } from './MenuGuideCard';
import { AppLocale, t } from '../i18n';

interface AchievementsModalProps {
  progress: PlayerProgress;
  locale: AppLocale;
  doubledIds: string[];
  showGuide: boolean;
  highlightClose?: boolean;
  onDismissGuide: () => void;
  onDoubleAchievement: (achievementId: string, coins: number) => void;
  onClose: () => void;
}

export default function AchievementsModal({
  progress,
  locale,
  doubledIds,
  showGuide,
  highlightClose = false,
  onDismissGuide,
  onDoubleAchievement,
  onClose,
}: AchievementsModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <div className="row-center">
            <RibbonMedalIcon size={22} />
            <h2 className="title-gold" style={{ margin: 0, fontSize: '1.14em' }}>{t(locale, 'achievements.title')}</h2>
          </div>
          <TourCloseButton onClick={onClose} highlight={highlightClose} ariaLabel={t(locale, 'common.close')} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {showGuide && (
            <MenuGuideCard
              icon={<RibbonMedalIcon size={20} />}
              title={t(locale, 'achievements.guideTitle')}
              tips={[
                t(locale, 'achievements.guide1'),
                t(locale, 'achievements.guide2'),
                t(locale, 'achievements.guide3'),
              ]}
              locale={locale}
              onDismiss={onDismissGuide}
            />
          )}
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.conquistasDesbloqueadas.includes(ach.id);
            const alreadyDoubled = doubledIds.includes(ach.id);
            const achievementText = {
              title: ach.tituloKey ? t(locale, ach.tituloKey) : ach.titulo,
              description: ach.descricaoKey ? t(locale, ach.descricaoKey) : ach.descricao,
            };
            return (
              <div key={ach.id} className="card" style={{ padding: '12px', opacity: unlocked ? 1 : 0.72 }}>
                <div className="row-between">
                  <strong>{achievementText.title}</strong>
                  {unlocked ? (
                    <span className="badge badge-success">
                      <CheckCircle2 size={14} /> {t(locale, 'achievements.unlocked')}
                    </span>
                  ) : (
                    <span className="badge">+{ach.recompensaMoedas} {t(locale, 'achievements.coins')}</span>
                  )}
                </div>
                <p className="muted" style={{ margin: '6px 0 0' }}>
                  {achievementText.description}
                </p>
                {unlocked && !alreadyDoubled && (
                  <button
                    className="btn btn-gold btn-full"
                    style={{ marginTop: 10, padding: '8px 12px', fontSize: '0.86em' }}
                    onClick={() => onDoubleAchievement(ach.id, ach.recompensaMoedas)}
                  >
                    <Film size={15} /> {t(locale, 'achievements.double')} (+{ach.recompensaMoedas})
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
