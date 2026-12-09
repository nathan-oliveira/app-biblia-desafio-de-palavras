import { Award, CheckCircle2, Film, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';

interface AchievementsModalProps {
  progress: PlayerProgress;
  doubledIds: string[];
  onDoubleAchievement: (achievementId: string, coins: number) => void;
  onClose: () => void;
}

export default function AchievementsModal({
  progress,
  doubledIds,
  onDoubleAchievement,
  onClose,
}: AchievementsModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <div className="row-center">
            <Award size={20} color="var(--gold)" />
            <h2 style={{ margin: 0, fontSize: '1.1em' }}>Conquistas</h2>
          </div>
          <button className="icon-circle-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                    <Film size={15} /> Resgatar +{ach.recompensaMoedas} Moedas em Dobro (Anúncio)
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
