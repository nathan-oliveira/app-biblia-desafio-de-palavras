import { ArrowDown, ArrowRight, ArrowUp, ChevronLeft, X } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import {
  BibleBookIcon,
  CalendarGoldIcon,
  CompassGoldIcon,
  MapPinGoldIcon,
  PlayBadgeIcon,
  ReviewCyanIcon,
  RibbonMedalIcon,
  TrophyGoldIcon,
} from './GameIcons';
import LionMascot from './LionMascot';
import { AppLocale, getOnboardingText, getTourCommonText } from '../i18n';

type DockMenuKey = 'map' | 'ranks' | 'achievements' | 'review';

interface OnboardingStep {
  id: string;
  target: string | null;
  icon: ReactNode;
  actionMenu?: DockMenuKey;
  actionPlay?: boolean;
}

const STEPS: OnboardingStep[] = [
  { id: 'welcome', target: null, icon: <BibleBookIcon size={24} /> },
  { id: 'rank', target: 'rank', icon: <TrophyGoldIcon size={22} /> },
  { id: 'play', target: 'play', icon: <PlayBadgeIcon size={22} dark={false} /> },
  { id: 'map', target: 'map', icon: <MapPinGoldIcon size={22} /> },
  { id: 'daily', target: 'daily', icon: <CalendarGoldIcon size={22} /> },
  { id: 'dock-map', target: 'dock-map', icon: <CompassGoldIcon size={22} />, actionMenu: 'map' },
  { id: 'dock-ranks', target: 'dock-ranks', icon: <TrophyGoldIcon size={22} />, actionMenu: 'ranks' },
  { id: 'dock-achievements', target: 'dock-achievements', icon: <RibbonMedalIcon size={22} />, actionMenu: 'achievements' },
  { id: 'dock-review', target: 'dock-review', icon: <ReviewCyanIcon size={22} />, actionMenu: 'review' },
  { id: 'go-play', target: 'play', icon: <PlayBadgeIcon size={22} dark={false} />, actionPlay: true },
];

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface OnboardingTourProps {
  locale: AppLocale;
  stepIndex: number;
  onStepChange: (nextIndex: number) => void;
  onSelectDockMenu: (menu: DockMenuKey) => void;
  onStartFirstPhase: () => void;
  onFinish: () => void;
}

export default function OnboardingTour({
  locale,
  stepIndex,
  onStepChange,
  onSelectDockMenu,
  onStartFirstPhase,
  onFinish,
}: OnboardingTourProps) {
  const [targetRect, setTargetRect] = useState<Rect | null>(null);

  const step = STEPS[stepIndex] ?? STEPS[0];
  const isActionStep = Boolean(step.actionMenu || step.actionPlay);

  useEffect(() => {
    const updateRect = () => {
      if (!step.target) {
        setTargetRect(null);
        return;
      }
      const el = document.querySelector(`[data-tour="${step.target}"]`);
      if (!el) {
        setTargetRect(null);
        return;
      }
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      const r = el.getBoundingClientRect();
      const pad = 6;
      setTargetRect({
        top: Math.max(4, r.top - pad),
        left: Math.max(4, r.left - pad),
        width: r.width + pad * 2,
        height: r.height + pad * 2,
      });
    };

    const timer = window.setTimeout(updateRect, 60);
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
    };
  }, [step.target]);

  const placeAbove = targetRect ? targetRect.top + targetRect.height / 2 > window.innerHeight * 0.54 : false;
  const arrowGap = isActionStep ? 46 : 12;

  const tooltipStyle: React.CSSProperties = !targetRect
    ? {
        position: 'fixed',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'min(92vw, 400px)',
      }
    : placeAbove
    ? {
        position: 'fixed',
        left: '50%',
        bottom: `${Math.max(12, window.innerHeight - targetRect.top + arrowGap)}px`,
        transform: 'translateX(-50%)',
        width: 'min(92vw, 400px)',
      }
    : {
        position: 'fixed',
        left: '50%',
        top: `${Math.min(window.innerHeight - 230, targetRect.top + targetRect.height + arrowGap)}px`,
        transform: 'translateX(-50%)',
        width: 'min(92vw, 400px)',
      };

  const stepText = getOnboardingText(locale, step.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tutorial inicial"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
      }}
    >
      {!targetRect ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 6, 12, 0.8)',
            backdropFilter: 'blur(4px)',
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
            borderRadius: 18,
            border: '2px solid var(--gold-bright)',
            boxShadow: '0 0 0 9999px rgba(5, 6, 12, 0.78), 0 0 22px rgba(245, 196, 81, 0.5)',
            pointerEvents: 'none',
            transition: 'all 0.24s ease',
          }}
        />
      )}

      {isActionStep && targetRect && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: 'fixed',
              left: targetRect.left + targetRect.width / 2,
              top: placeAbove ? Math.max(8, targetRect.top - 38) : targetRect.top + targetRect.height + 6,
              zIndex: 94,
              pointerEvents: 'none',
              animation: 'tourArrowBounce 0.9s ease-in-out infinite',
              filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.6))',
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'linear-gradient(180deg, #ffe07d 0%, #e7a424 100%)',
                border: '2px solid #fff6cf',
                color: '#1c1104',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {placeAbove ? <ArrowDown size={18} strokeWidth={2.8} /> : <ArrowUp size={18} strokeWidth={2.8} />}
            </div>
          </div>

          <button
            aria-label={getTourCommonText(locale, 'tutorial')}
            onClick={() => {
              if (step.actionPlay) {
                onStartFirstPhase();
              } else if (step.actionMenu) {
                onSelectDockMenu(step.actionMenu);
              }
            }}
            style={{
              position: 'fixed',
              top: targetRect.top,
              left: targetRect.left,
              width: targetRect.width,
              height: targetRect.height,
              borderRadius: 18,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              zIndex: 95,
            }}
          />
        </>
      )}

      <div
        className="card card-hero"
        style={{
          ...tooltipStyle,
          zIndex: 92,
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          borderColor: 'var(--border-glow)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
          animation: 'fadeIn 0.2s ease',
        }}
      >
        <div className="row-between">
          <span className="badge badge-gold tabular">
            Passo {stepIndex + 1} de {STEPS.length}
          </span>
          <button
            className="btn btn-secondary"
            onClick={onFinish}
            style={{ padding: '4px 10px', fontSize: '0.78em', borderRadius: 999 }}
          >
            {getTourCommonText(locale, 'skip')} <X size={13} />
          </button>
        </div>

        {stepIndex === 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', margin: '2px 0' }}>
            <LionMascot mood="happy" size={76} ringPct={100} />
          </div>
        )}

        <div className="row-center" style={{ gap: 10 }}>
          {step.icon}
          <h3 className="title-gold display-serif" style={{ margin: 0, fontSize: '1.12em' }}>
            {stepText.title}
          </h3>
        </div>

        <p style={{ margin: 0, fontSize: '0.9em', lineHeight: 1.48, color: 'var(--text)' }}>
          {stepText.description}
        </p>

        <div style={{ display: 'flex', gap: 5, justifyContent: 'center' }}>
          {STEPS.map((s, idx) => (
            <span
              key={s.id}
              style={{
                width: idx === stepIndex ? 18 : 6,
                height: 6,
                borderRadius: 999,
                background: idx === stepIndex ? 'var(--gold)' : 'var(--border)',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </div>

        <div className="row-between" style={{ gap: 10, position: 'relative' }}>
          {stepIndex > 0 ? (
            <button
              className="btn btn-secondary"
              onClick={() => onStepChange(Math.max(0, stepIndex - 1))}
              style={{ padding: '10px 14px', fontSize: '0.88em' }}
            >
              <ChevronLeft size={16} /> {getTourCommonText(locale, 'previous')}
            </button>
          ) : (
            <span />
          )}

          {isActionStep ? (
            <span className="text-gold" style={{ fontSize: '0.84em', marginLeft: 'auto' }}>
              {step.actionPlay ? getTourCommonText(locale, 'tapAbove') : getTourCommonText(locale, 'tapBelow')}
            </span>
          ) : (
            <>
            <button
              className="btn btn-primary"
              onClick={() => onStepChange(stepIndex + 1)}
              style={{
                padding: '10px 16px',
                fontSize: '0.9em',
                marginLeft: 'auto',
              }}
            >
              {getTourCommonText(locale, 'next')}
            </button>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: '29px',
                top: '-100%',
                width: 30,
                height: 30,
                transform: 'translateY(-50%)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'linear-gradient(180deg, #ffe07d 0%, #e7a424 100%)',
                border: '2px solid #fff6cf',
                color: '#241707',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.55)',
                pointerEvents: 'none',
                animation: 'tourNextArrowBounce 0.9s ease-in-out infinite',
                rotate: '90deg'
              }}
            >
              <ArrowRight size={17} strokeWidth={3.2} />
            </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
