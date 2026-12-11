import { BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Question } from '../types/game';
import { vibratePattern } from '../utils/haptics';
import { getQuestionsByIds } from '../utils/questionLoader';
import { playSuccessChime } from '../utils/sound';
import { ReviewCyanIcon } from './GameIcons';
import MenuGuideCard, { TourCloseButton } from './MenuGuideCard';
import { AppLocale, t } from '../i18n';

interface ReviewErrorsModalProps {
  errorIds: number[];
  locale: AppLocale;
  vibracaoAtiva: boolean;
  somAtivo: boolean;
  showGuide: boolean;
  highlightClose?: boolean;
  onDismissGuide: () => void;
  onResolvedQuestion: (questionId: number) => void;
  onClose: () => void;
}

export default function ReviewErrorsModal({
  errorIds,
  locale,
  vibracaoAtiva,
  somAtivo,
  showGuide,
  highlightClose = false,
  onDismissGuide,
  onResolvedQuestion,
  onClose,
}: ReviewErrorsModalProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getQuestionsByIds(errorIds, locale).then((list) => {
      if (active) {
        setQuestions(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [errorIds, locale]);

  const current = questions[index];

  const handleAnswer = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    const isRight = optIdx === current.correta;
    vibratePattern(vibracaoAtiva, isRight ? 35 : [50, 40, 50]);
    if (isRight) {
      playSuccessChime(somAtivo);
      onResolvedQuestion(current.id);
    }
  };

  const handleNext = () => {
    setSelected(null);
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <div className="row-center">
            <ReviewCyanIcon size={22} />
            <h2 className="display-serif text-cyan" style={{ margin: 0, fontSize: '1.12em' }}>{t(locale, 'review.title')}</h2>
          </div>
          <TourCloseButton onClick={onClose} highlight={highlightClose} ariaLabel={t(locale, 'review.close')} />
        </div>

        {showGuide && (
          <MenuGuideCard
            locale={locale}
            icon={<ReviewCyanIcon size={20} />}
            title={t(locale, 'review.guideTitle')}
            tips={[
              t(locale, 'review.guide1'),
              t(locale, 'review.guide2'),
            ]}
            onDismiss={onDismissGuide}
          />
        )}

        {loading ? (
          <p className="muted">{t(locale, 'review.loading')}</p>
        ) : questions.length === 0 ? (
          <p className="muted">
            {t(locale, 'review.empty')}
          </p>
        ) : (
          current && (
            <>
              <div className="row-between muted">
                <span>
                  {t(locale, 'review.question', { current: index + 1, total: questions.length })}
                </span>
                <span>{current.categoria}</span>
              </div>

              <div className="card" style={{ padding: '14px' }}>
                <strong>{current.pergunta}</strong>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {current.alternativas.map((alt, idx) => {
                  let cls = 'option-btn';
                  if (selected !== null) {
                    if (idx === current.correta) cls += ' correct';
                    else if (idx === selected) cls += ' wrong';
                  }
                  return (
                    <button
                      key={idx}
                      className={cls}
                      onClick={() => handleAnswer(idx)}
                      disabled={selected !== null}
                    >
                      <span className="option-letter">{['A', 'B', 'C', 'D'][idx] ?? idx + 1}</span>
                      <span>{alt}</span>
                      {selected !== null && idx === current.correta && <CheckCircle2 size={18} />}
                      {selected !== null && idx === selected && idx !== current.correta && (
                        <XCircle size={18} />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="row-center">
                    <BookOpen size={16} color="var(--primary)" />
                    <strong>{current.referencia}</strong>
                  </div>
                  <p className="muted" style={{ margin: 0 }}>
                    {current.curiosidade}
                  </p>
                  <button className="btn btn-primary btn-full" onClick={handleNext}>
                    {index + 1 < questions.length ? t(locale, 'review.next') : t(locale, 'review.finish')}
                  </button>
                </div>
              )}
            </>
          )
        )}
      </div>
    </div>
  );
}
