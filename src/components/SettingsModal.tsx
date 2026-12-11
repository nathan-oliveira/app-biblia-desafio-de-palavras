import { Copy, Download, HelpCircle, Moon, RotateCcw, Sun, Upload, Vibrate, Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { FontScale, PlayerProgress, ThemeMode } from '../types/game';
import { exportProgressBase64 } from '../utils/storage';
import { LOCALE_OPTIONS, t } from '../i18n';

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
    setFeedback(t(locale, 'settings.backupGenerated'));
  };

  const handleImport = () => {
    const ok = onImportBase64(importCode);
    if (ok) {
      setFeedback(t(locale, 'settings.restored'));
      setImportCode('');
    } else {
      setFeedback(t(locale, 'settings.invalidCode'));
    }
  };

  const handleReset = () => {
    if (window.confirm(t(locale, 'settings.resetConfirm'))) {
      onResetAll();
      setFeedback(t(locale, 'settings.resetDone'));
    }
  };

  const locale = progress.configuracoes.idioma;
  const setLocale = (idioma: typeof progress.configuracoes.idioma) =>
    onUpdateSettings({ idioma, idiomaSelecionado: true });

  const setTheme = (tema: ThemeMode) => onUpdateSettings({ tema });
  const setFont = (tamanhoFonte: FontScale) => onUpdateSettings({ tamanhoFonte });

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <h2 style={{ margin: 0, fontSize: '1.1em' }}>{t(locale, 'settings.title')}</h2>
          <button className="icon-circle-btn" onClick={onClose} aria-label={t(locale, 'common.close')}>
            <X size={18} />
          </button>
        </div>

        <div>
          <div className="muted" style={{ marginBottom: 6 }}>{t(locale, 'settings.visualTheme')}</div>
          <div className="grid-2">
            <button
              className={`btn ${progress.configuracoes.tema === 'claro' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTheme('claro')}
            >
              <Sun size={16} /> {t(locale, 'settings.parchment')}
            </button>
            <button
              className={`btn ${progress.configuracoes.tema === 'escuro' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTheme('escuro')}
            >
              <Moon size={16} /> {t(locale, 'settings.night')}
            </button>
          </div>
        </div>

        <div>
          <div className="muted" style={{ marginBottom: 6 }}>{t(locale, 'settings.fontSize')}</div>
          <div className="grid-3">
            {(['normal', 'grande', 'extra-grande'] as FontScale[]).map((f) => (
              <button
                key={f}
                className={`btn ${progress.configuracoes.tamanhoFonte === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFont(f)}
              >
                {f === 'normal' ? t(locale, 'settings.normal') : f === 'grande' ? t(locale, 'settings.large') : t(locale, 'settings.extra')}
              </button>
            ))}
          </div>
        </div>

        <div className="row-between card" style={{ padding: '12px' }}>
          <div className="row-center">
            <Vibrate size={18} />
            <span>{t(locale, 'settings.vibration')}</span>
          </div>
          <button
            className={`btn ${progress.configuracoes.vibracaoAtiva ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() =>
              onUpdateSettings({ vibracaoAtiva: !progress.configuracoes.vibracaoAtiva })
            }
          >
            {progress.configuracoes.vibracaoAtiva ? t(locale, 'common.active') : t(locale, 'common.inactive')}
          </button>
        </div>

        <div className="row-between card" style={{ padding: '12px' }}>
          <div className="row-center">
            {progress.configuracoes.somAtivo ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>{t(locale, 'settings.sound')}</span>
          </div>
          <button
            className={`btn ${progress.configuracoes.somAtivo ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() =>
              onUpdateSettings({ somAtivo: !progress.configuracoes.somAtivo })
            }
          >
            {progress.configuracoes.somAtivo ? t(locale, 'common.on') : t(locale, 'common.off')}
          </button>
        </div>

        <div className="row-between muted">
          <span>{t(locale, 'settings.bibleTranslation')}</span>
          <strong>{progress.configuracoes.traducaoBase}</strong>
        </div>

        <div className="card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <strong>{t(locale, 'settings.backup')}</strong>
          <button className="btn btn-secondary btn-full" onClick={handleGenerateBackup}>
            <Download size={16} /> {t(locale, 'settings.export')}
          </button>
          {backupCode && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <textarea className="textarea-code" readOnly value={backupCode} />
              <button
                className="btn btn-secondary"
                onClick={() => navigator.clipboard?.writeText(backupCode)}
              >
                <Copy size={15} /> {t(locale, 'settings.copy')}
              </button>
            </div>
          )}

          <textarea
            className="textarea-code"
            placeholder={t(locale, 'settings.paste')}
            value={importCode}
            onChange={(e) => setImportCode(e.target.value)}
          />
          <button className="btn btn-secondary btn-full" onClick={handleImport} disabled={!importCode.trim()}>
            <Upload size={16} /> {t(locale, 'settings.import')}
          </button>
        </div>

        {feedback && <div className="badge badge-success">{feedback}</div>}

        <button className="btn btn-secondary btn-full" onClick={onReplayTutorial}>
          <HelpCircle size={16} color="var(--gold)" /> {t(locale, 'settings.replayTutorial')}
        </button>

        <button className="btn btn-secondary btn-full" onClick={handleReset} style={{ color: 'var(--danger)' }}>
          <RotateCcw size={16} /> {t(locale, 'settings.resetProgress')}
        </button>

        <div>
          <div className="muted" style={{ marginBottom: 6 }}>{t(locale, 'common.language')}</div>
          <div className="grid-2">
            {LOCALE_OPTIONS.map((option) => (
              <button
                key={option.locale}
                className={`btn ${progress.configuracoes.idioma === option.locale ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setLocale(option.locale)}
              >
                {option.nativeName}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
