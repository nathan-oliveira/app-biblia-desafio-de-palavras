import { Copy, Download, HelpCircle, Moon, RotateCcw, Sun, Upload, Vibrate, Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { FontScale, PlayerProgress, ThemeMode } from '../types/game';
import { exportProgressBase64 } from '../utils/storage';

interface SettingsModalProps {
  progress: PlayerProgress;
  onUpdateSettings: (partial: Partial<PlayerProgress['configuracoes']>) => void;
  onImportBase64: (code: string) => boolean;
  onReplayTutorial: () => void;
  onResetAll: () => void;
  onClose: () => void;
}

export default function SettingsModal({
  progress,
  onUpdateSettings,
  onImportBase64,
  onReplayTutorial,
  onResetAll,
  onClose,
}: SettingsModalProps) {
  const [backupCode, setBackupCode] = useState('');
  const [importCode, setImportCode] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleGenerateBackup = () => {
    const code = exportProgressBase64(progress);
    setBackupCode(code);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setFeedback('Código de backup gerado! Copie e guarde em um local seguro.');
  };

  const handleImport = () => {
    const ok = onImportBase64(importCode);
    if (ok) {
      setFeedback('Progresso restaurado com sucesso!');
      setImportCode('');
    } else {
      setFeedback('Código inválido. Verifique se copiou todo o texto.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja zerar todo o seu progresso?')) {
      onResetAll();
      setFeedback('Progresso reiniciado.');
    }
  };

  const setTheme = (tema: ThemeMode) => onUpdateSettings({ tema });
  const setFont = (tamanhoFonte: FontScale) => onUpdateSettings({ tamanhoFonte });

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <h2 style={{ margin: 0, fontSize: '1.1em' }}>Configurações</h2>
          <button className="icon-circle-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <div>
          <div className="muted" style={{ marginBottom: 6 }}>Tema Visual</div>
          <div className="grid-2">
            <button
              className={`btn ${progress.configuracoes.tema === 'claro' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTheme('claro')}
            >
              <Sun size={16} /> Pergaminho
            </button>
            <button
              className={`btn ${progress.configuracoes.tema === 'escuro' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTheme('escuro')}
            >
              <Moon size={16} /> Noturno
            </button>
          </div>
        </div>

        <div>
          <div className="muted" style={{ marginBottom: 6 }}>Tamanho da Fonte</div>
          <div className="grid-3">
            {(['normal', 'grande', 'extra-grande'] as FontScale[]).map((f) => (
              <button
                key={f}
                className={`btn ${progress.configuracoes.tamanhoFonte === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFont(f)}
              >
                {f === 'normal' ? 'Normal' : f === 'grande' ? 'Grande' : 'Extra'}
              </button>
            ))}
          </div>
        </div>

        <div className="row-between card" style={{ padding: '12px' }}>
          <div className="row-center">
            <Vibrate size={18} />
            <span>Vibração ao responder</span>
          </div>
          <button
            className={`btn ${progress.configuracoes.vibracaoAtiva ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() =>
              onUpdateSettings({ vibracaoAtiva: !progress.configuracoes.vibracaoAtiva })
            }
          >
            {progress.configuracoes.vibracaoAtiva ? 'Ativa' : 'Desligada'}
          </button>
        </div>

        <div className="row-between card" style={{ padding: '12px' }}>
          <div className="row-center">
            {progress.configuracoes.somAtivo ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>Efeitos sonoros</span>
          </div>
          <button
            className={`btn ${progress.configuracoes.somAtivo ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() =>
              onUpdateSettings({ somAtivo: !progress.configuracoes.somAtivo })
            }
          >
            {progress.configuracoes.somAtivo ? 'Ativo' : 'Desligado'}
          </button>
        </div>

        <div className="row-between muted">
          <span>Tradução Base</span>
          <strong>{progress.configuracoes.traducaoBase}</strong>
        </div>

        <div className="card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <strong>Backup do Progresso (Base64)</strong>
          <button className="btn btn-secondary btn-full" onClick={handleGenerateBackup}>
            <Download size={16} /> Exportar Código de Backup
          </button>
          {backupCode && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <textarea className="textarea-code" readOnly value={backupCode} />
              <button
                className="btn btn-secondary"
                onClick={() => navigator.clipboard?.writeText(backupCode)}
              >
                <Copy size={15} /> Copiar Código
              </button>
            </div>
          )}

          <textarea
            className="textarea-code"
            placeholder="Cole aqui um código Base64 para restaurar..."
            value={importCode}
            onChange={(e) => setImportCode(e.target.value)}
          />
          <button className="btn btn-secondary btn-full" onClick={handleImport} disabled={!importCode.trim()}>
            <Upload size={16} /> Importar Backup
          </button>
        </div>

        {feedback && <div className="badge badge-success">{feedback}</div>}

        <button className="btn btn-secondary btn-full" onClick={onReplayTutorial}>
          <HelpCircle size={16} color="var(--gold)" /> Rever Tutorial Inicial
        </button>

        <button className="btn btn-secondary btn-full" onClick={handleReset} style={{ color: 'var(--danger)' }}>
          <RotateCcw size={16} /> Zerar Progresso
        </button>
      </div>
    </div>
  );
}
