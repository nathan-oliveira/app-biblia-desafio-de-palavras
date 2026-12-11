import { ArrowDown, ArrowUp, Check, X } from 'lucide-react';
import { ReactNode } from 'react';
import { AppLocale, getGuideText } from '../i18n';

interface MenuGuideCardProps {
  icon: ReactNode;
  title: string;
  tips: string[];
  showDismissArrow?: boolean;
  onDismiss: () => void;
  locale: AppLocale;
}

export function TourCloseButton({
  onClick,
  highlight = false,
  ariaLabel = 'Fechar',
}: {
  onClick: () => void;
  highlight?: boolean;
  ariaLabel?: string;
}) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      {highlight && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: 'calc(100% + 6px)',
            zIndex: 20,
            pointerEvents: 'none',
            animation: 'tourArrowBounce 0.9s ease-in-out infinite',
            filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.6))',
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              background: 'linear-gradient(180deg, #ffe07d 0%, #e7a424 100%)',
              border: '2px solid #fff6cf',
              color: '#1c1104',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUp size={15} strokeWidth={2.8} />
          </div>
        </div>
      )}
      <button
        className="icon-circle-btn"
        onClick={onClick}
        aria-label={ariaLabel}
        style={
          highlight
            ? {
                borderColor: 'var(--gold-bright)',
                borderWidth: 2,
                boxShadow: '0 0 16px rgba(245, 196, 81, 0.65)',
              }
            : undefined
        }
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default function MenuGuideCard({
  icon,
  title,
  tips,
  showDismissArrow = true,
  onDismiss,
  locale,
}: MenuGuideCardProps) {
  return (
    <div
      className="card card-hero"
      style={{
        flexShrink: 0,
        padding: '13px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '9px',
        borderColor: 'var(--border-glow)',
        background: 'linear-gradient(145deg, rgba(245, 196, 81, 0.14), rgba(22, 20, 38, 0.92))',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div className="row-between">
        <div className="row-center" style={{ gap: 8 }}>
          {icon}
          <strong className="title-gold display-serif" style={{ fontSize: '0.98em' }}>
            {title}
          </strong>
        </div>
        <span className="badge badge-gold" style={{ fontSize: '0.7em', padding: '2px 8px' }}>
          {getGuideText(locale, 'quickGuide')}
        </span>
      </div>

      <ul
        style={{
          margin: 0,
          paddingLeft: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 5,
          fontSize: '0.84em',
          lineHeight: 1.4,
          color: 'var(--text)',
        }}
      >
        {tips.map((tip, idx) => (
          <li key={idx}>{tip}</li>
        ))}
      </ul>

      <div style={{ position: 'relative', marginTop: 4 }}>
        {showDismissArrow && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: -18,
              zIndex: 5,
              pointerEvents: 'none',
              animation: 'tourArrowBounce 0.9s ease-in-out infinite',
              filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.55))',
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: 'linear-gradient(180deg, #ffe07d 0%, #e7a424 100%)',
                border: '2px solid #fff6cf',
                color: '#1c1104',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowDown size={14} strokeWidth={2.8} />
            </div>
          </div>
        )}
        <button
          className="btn btn-gold btn-full"
          onClick={onDismiss}
          style={{ padding: '9px 12px', fontSize: '0.86em' }}
        >
          <Check size={15} /> {getGuideText(locale, 'understood')}
        </button>
      </div>
    </div>
  );
}
