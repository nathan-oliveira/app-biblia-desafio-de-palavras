import { ShieldCheck, Trophy, X } from 'lucide-react';
import { RANK_TIERS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';
import RankEmblem from './RankEmblem';

interface RanksModalProps {
  progress: PlayerProgress;
  onClose: () => void;
}

export default function RanksModal({ progress, onClose }: RanksModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <div className="row-center">
            <Trophy size={20} color="var(--gold)" />
            <h2 style={{ margin: 0, fontSize: '1.12em' }}>Patentes (21 Níveis)</h2>
          </div>
          <button className="icon-circle-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <p className="muted" style={{ margin: 0 }}>
          Sua pontuação atual: <strong className="tabular">{progress.pontosPatente} pts</strong>.
          Ao subir de patente, você ganha 2 rodadas de proteção contra rebaixamento.
        </p>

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
