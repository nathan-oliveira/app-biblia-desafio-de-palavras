import { ArrowDown, ChevronLeft, ChevronRight, Eye, Scissors, SkipForward, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BibleBookIcon, SparkleStarIcon } from './GameIcons';

interface QuizStep {
  id: string;
  target: string | null;
  title: string;
  description: string;
  showHintsLegend?: boolean;
}

const QUIZ_STEPS: QuizStep[] = [
  {
    id: 'question',
    target: 'question',
    title: 'Pergunta e Alternativas',
    description:
      'Leia o desafio bíblico com calma e toque em uma das alternativas (A, B, C ou D) logo abaixo para responder.',
  },
  {
    id: 'powerups',
    target: 'powerups',
    title: 'Como usar as Ajudas',
    description: 'Se ficar em dúvida, use uma das 3 ajudas na barra abaixo:',
    showHintsLegend: true,
  },
  {
    id: 'ready',
    target: null,
    title: 'Tudo pronto na Fase 1!',
    description:
      'Cada acerto soma pontos para subir de patente e rende Moedas de Sabedoria. Boa jornada!',
  },
];

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export default function QuizTutorialOverlay({ onFinish }: { onFinish: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);

  const step = QUIZ_STEPS[stepIndex];
  const isLast = stepIndex === QUIZ_STEPS.length - 1;

  useEffect(() => {
    const updateRect = () => {
      if (!step.target) {
        setTargetRect(null);
        return;
      }
      const el = document.querySelector(`[data-quiz-tour="${step.target}"]`);
      if (!el) {
        setTargetRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      const pad = 6;
      setTargetRect({
        top: Math.max(4, r.top - pad),
        left: Math.max(4, r.left - pad),
        width: r.width + pad * 2,
        height: r.height + pad * 2,
      });
    };

    // Aguarda a animação .question-enter (280ms) terminar para alinhar sem deslocamento
    const timerImmediate = window.setTimeout(updateRect, 20);
    const timerSettled = window.setTimeout(updateRect, 310);
    window.addEventListener('resize', updateRect);
    return () => {
      window.clearTimeout(timerImmediate);
      window.clearTimeout(timerSettled);
      window.removeEventListener('resize', updateRect);
    };
  }, [step.target]);

  const placeAbove = targetRect ? targetRect.top + targetRect.height / 2 > window.innerHeight * 0.54 : false;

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
        bottom: `${Math.max(12, window.innerHeight - targetRect.top + 14)}px`,
        transform: 'translateX(-50%)',
        width: 'min(92vw, 400px)',
      }
    : {
        position: 'fixed',
        left: '50%',
        top: `${Math.min(window.innerHeight - 250, targetRect.top + targetRect.height + 14)}px`,
        transform: 'translateX(-50%)',
        width: 'min(92vw, 400px)',
      };

  return (
    <div role="dialog" aria-modal="true" aria-label="Tutorial da Fase 1" style={{ position: 'fixed', inset: 0, zIndex: 90 }}>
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

      <div
        className="card card-hero"
        style={{
          ...tooltipStyle,
          zIndex: 92,
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
          borderColor: 'var(--border-glow)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
          animation: 'fadeIn 0.2s ease',
        }}
      >
        <div className="row-between">
          <span className="badge badge-gold tabular">
            Fase 1 • {stepIndex + 1} de {QUIZ_STEPS.length}
          </span>
          <button
            className="btn btn-secondary"
            onClick={onFinish}
            style={{ padding: '4px 10px', fontSize: '0.78em', borderRadius: 999 }}
          >
            Pular <X size={13} />
          </button>
        </div>

        <div className="row-center" style={{ gap: 9 }}>
          {stepIndex === 0 ? (
            <BibleBookIcon size={21} />
          ) : (
            <SparkleStarIcon size={20} />
          )}
          <h3 className="title-gold display-serif" style={{ margin: 0, fontSize: '1.1em' }}>
            {step.title}
          </h3>
        </div>

        <p style={{ margin: 0, fontSize: '0.88em', lineHeight: 1.45, color: 'var(--text)' }}>
          {step.description}
        </p>

        {step.showHintsLegend && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.84em' }}>
            <div className="row-center">
              <Scissors size={15} color="var(--gold)" />
              <span>
                <strong className="text-gold">50/50:</strong> elimina 2 alternativas erradas.
              </span>
            </div>
            <div className="row-center">
              <Eye size={15} color="var(--cyan)" />
              <span>
                <strong className="text-cyan">Referência:</strong> mostra o livro e versículo.
              </span>
            </div>
            <div className="row-center">
              <SkipForward size={15} color="var(--text)" />
              <span>
                <strong>Pular:</strong> avança para a próxima se estiver difícil.
              </span>
            </div>
          </div>
        )}

        <div className="row-between" style={{ gap: 10, marginTop: 10 }}>
          {stepIndex > 0 ? (
            <button
              className="btn btn-secondary"
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              style={{ padding: '9px 14px', fontSize: '0.86em' }}
            >
              <ChevronLeft size={16} /> Anterior
            </button>
          ) : (
            <span />
          )}

          <div style={{ position: 'relative', marginLeft: 'auto' }}>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: -20,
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
            <button
              className="btn btn-primary"
              onClick={() => {
                if (isLast) {
                  onFinish();
                } else {
                  setStepIndex((i) => i + 1);
                }
              }}
              style={{ padding: '9px 16px', fontSize: '0.88em' }}
            >
              {isLast ? 'Começar Fase 1!' : 'Próximo'}
              {!isLast && <ChevronRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
