import { CheckCircle2, Film } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';
import { RibbonMedalIcon } from './GameIcons';
import MenuGuideCard, { TourCloseButton } from './MenuGuideCard';

interface AchievementsModalProps {
  progress: PlayerProgress;
  doubledIds: string[];
  showGuide: boolean;
  highlightClose?: boolean;
  onDismissGuide: () => void;
  onDoubleAchievement: (achievementId: string, coins: number) => void;
  onClose: () => void;
}

export default function AchievementsModal({
  progress,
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
            <h2 className="title-gold" style={{ margin: 0, fontSize: '1.14em' }}>Conquistas</h2>
          </div>
          <TourCloseButton onClick={onClose} highlight={highlightClose} ariaLabel="Fechar" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {showGuide && (
            <MenuGuideCard
              icon={<RibbonMedalIcon size={20} />}
              title="Como funcionam as Conquistas"
              tips={[
                'Complete metas especiais enquanto joga para desbloquear medalhas permanentes.',
                'Cada conquista dá Moedas de Sabedoria como recompensa.',
                'Após desbloquear, você pode tocar em Resgatar em Dobro para ganhar o dobro de moedas!',
              ]}
              onDismiss={onDismissGuide}
            />
          )}
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.conquistasDesbloqueadas.includes(ach.id);
            const alreadyDoubled = doubledIds.includes(ach.id);
            return (
              <div key={ach.id} className="card" style={{ padding: '12px', opacity: unlocked ? 1 : 0.72 }}>
                <div className="row-between">
                  <strong>{ach.titulo}</strong>
                  {unlocked ? (
                    <span className="badge badge-success">
                      <CheckCircle2 size={14} /> Desbloqueada
                    </span>
                  ) : (
                    <span className="badge">+{ach.recompensaMoedas} moedas</span>
                  )}
                </div>
                <p className="muted" style={{ margin: '6px 0 0' }}>
                  {ach.descricao}
                </p>
                {unlocked && !alreadyDoubled && (
                  <button
                    className="btn btn-gold btn-full"
                    style={{ marginTop: 10, padding: '8px 12px', fontSize: '0.86em' }}
                    onClick={() => onDoubleAchievement(ach.id, ach.recompensaMoedas)}
                  >
                    <Film size={15} /> Resgatar em Dobro (+{ach.recompensaMoedas})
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
