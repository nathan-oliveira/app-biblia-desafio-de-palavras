import { ShieldCheck } from 'lucide-react';
import { RANK_TIERS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';
import { TrophyGoldIcon } from './GameIcons';
import MenuGuideCard, { TourCloseButton } from './MenuGuideCard';
import RankEmblem from './RankEmblem';

interface RanksModalProps {
  progress: PlayerProgress;
  showGuide: boolean;
  highlightClose?: boolean;
  onDismissGuide: () => void;
  onClose: () => void;
}

export default function RanksModal({
  progress,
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
            <h2 className="title-gold" style={{ margin: 0, fontSize: '1.14em' }}>Patentes (21 Níveis)</h2>
          </div>
          <TourCloseButton onClick={onClose} highlight={highlightClose} ariaLabel="Fechar" />
        </div>

        <p className="muted" style={{ margin: 0 }}>
          Sua pontuação atual: <strong className="tabular">{progress.pontosPatente} pts</strong>.
          Ao subir de patente, você ganha 2 rodadas de proteção contra rebaixamento.
        </p>

        {showGuide && (
          <MenuGuideCard
            icon={<TrophyGoldIcon size={20} />}
            title="Como funcionam as Patentes"
            tips={[
              'São 21 níveis bíblicos — de Ouvinte I até Guardião da Palavra.',
              'Acertar perguntas soma pontos de patente; errar sem proteção pode reduzir pontos.',
              'Ao subir de nível você ganha 2 rodadas de proteção e pode conquistar o selo Invicto.',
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
                        <strong>{r.tituloCompleto}</strong>
                        {isCurrent && <span className="badge badge-success">Atual</span>}
                        {isInvicto && (
                          <span className="badge badge-gold">
                            <ShieldCheck size={13} /> Invicto
                          </span>
                        )}
                      </div>
                      <span className="muted tabular">
                        {r.maxPontos !== null ? `${r.minPontos}–${r.maxPontos}` : `${r.minPontos}+`}
                      </span>
                    </div>
                    <div className="muted" style={{ marginTop: 2, fontSize: '0.78em' }}>
                      {r.visual}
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
