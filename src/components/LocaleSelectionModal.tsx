import { Globe2 } from 'lucide-react';
import { AppLocale, LOCALE_OPTIONS, t } from '../i18n';

interface LocaleSelectionModalProps {
  locale: AppLocale;
  onSelect: (locale: AppLocale) => void;
}

export default function LocaleSelectionModal({ locale, onSelect }: LocaleSelectionModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t(locale, 'localeSelection.title')}>
      <div className="modal-card" style={{ maxWidth: 420 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8 }}>
          <span className="dock-icon-wrap" style={{ width: 54, height: 54 }}>
            <Globe2 size={28} />
          </span>
          <h2 className="title-gold display-serif" style={{ margin: 0 }}>{t(locale, 'localeSelection.title')}</h2>
          <p className="muted" style={{ margin: '2px 0 8px' }}>{t(locale, 'localeSelection.subtitle')}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {LOCALE_OPTIONS.map((option) => (
            <button
              key={option.locale}
              className="btn btn-secondary btn-full"
              onClick={() => onSelect(option.locale)}
              style={{ justifyContent: 'space-between', padding: '13px 16px' }}
            >
              <strong>{option.nativeName}</strong>
              <span className="muted">{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
