import { CheckCircle2, Film, Sparkles, X, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { REWARD_DESAFIO_DIARIO_MOEDAS } from '../data/gameConfig';
import { PlayerProgress, Question } from '../types/game';
import { vibratePattern } from '../utils/haptics';
import { getDailyChallengeQuestion } from '../utils/questionLoader';
import { playSuccessChime } from '../utils/sound';
import { getTodayKey } from '../utils/storage';
import { CalendarGoldIcon } from './GameIcons';
import { getDailyChallengeText } from '../i18n';

interface DailyChallengeModalProps {
  progress: PlayerProgress;
  onCompleteDaily: (questionId: number, isCorrect: boolean, isExtraRound: boolean) => void;
  onDoubleDailyReward: () => void;
  onUnlockExtraRound: () => Promise<boolean>;
  onClose: () => void;
}

export default function DailyChallengeModal({
  progress,
  onCompleteDaily,
  onDoubleDailyReward,
  onUnlockExtraRound,
  onClose,
}: DailyChallengeModalProps) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [isExtraSession, setIsExtraSession] = useState(false);
  const [doubled, setDoubled] = useState(false);

  const today = getTodayKey();
  const locale = progress.configuracoes.idioma;

  useEffect(() => {
    const salt = isExtraSession ? 1 : 0;
    getDailyChallengeQuestion(today, progress.historicoRecenteIds, salt, progress.configuracoes.idioma).then((q) => {
      setQuestion(q);
      setSelected(null);
      setDoubled(false);
    });
  }, [today, isExtraSession, progress.configuracoes.idioma]);

  const alreadyFinishedBase = progress.desafioDiario.concluidoHoje && !isExtraSession;

  const handleSelect = (idx: number) => {
    if (selected !== null || !question || alreadyFinishedBase) return;
    setSelected(idx);
    const isRight = idx === question.correta;
    vibratePattern(progress.configuracoes.vibracaoAtiva, isRight ? 40 : [60, 40, 60]);
    if (isRight) {
      playSuccessChime(progress.configuracoes.somAtivo, true);
    }
    onCompleteDaily(question.id, isRight, isExtraSession);
  };

  const handleStartExtra = async () => {
    const ok = await onUnlockExtraRound();
    if (ok) {
      setIsExtraSession(true);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="row-between">
          <div className="row-center">
            <CalendarGoldIcon size={22} />
            <h2 className="title-gold" style={{ margin: 0, fontSize: '1.14em' }}>{getDailyChallengeText(locale, 'title')}</h2>
          </div>
          <button className="icon-circle-btn" onClick={onClose} aria-label={getDailyChallengeText(locale, 'close')}>
            <X size={18} />
          </button>
        </div>

        <div className="row-between">
          <span className="badge badge-gold">
            {getDailyChallengeText(locale, 'streak')}: {progress.desafioDiario.diasSeguidos} {locale === 'pt-BR' ? 'dia(s)' : locale === 'en' ? 'day(s)' : locale === 'es' ? 'día(s)' : 'jour(s)'}
          </span>
          <span className="muted">{today}</span>
        </div>

        {alreadyFinishedBase && selected === null ? (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong>{getDailyChallengeText(locale, 'completedTitle')}</strong>
            <p className="muted" style={{ margin: 0 }}>
              {getDailyChallengeText(locale, 'completedDescription')}
            </p>
            {!progress.desafioDiario.rodadaExtraUsadaHoje && (
              <button className="btn btn-gold btn-full" onClick={handleStartExtra}>
                <Film size={17} /> {getDailyChallengeText(locale, 'extraRound')}
              </button>
            )}
          </div>
        ) : (
          question && (
            <>
              <div className="card" style={{ padding: '14px' }}>
                <div className="muted" style={{ marginBottom: 6 }}>
                  {question.categoria}
                </div>
                <strong>{question.pergunta}</strong>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {question.alternativas.map((alt, idx) => {
                  let cls = 'option-btn';
                  if (selected !== null) {
                    if (idx === question.correta) cls += ' correct';
                    else if (idx === selected) cls += ' wrong';
                  }
                  return (
                    <button
                      key={idx}
                      className={cls}
                      onClick={() => handleSelect(idx)}
                      disabled={selected !== null}
                    >
                      <span className="option-letter">{['A', 'B', 'C', 'D'][idx] ?? idx + 1}</span>
                      <span>{alt}</span>
                      {selected !== null && idx === question.correta && <CheckCircle2 size={18} />}
                      {selected !== null && idx === selected && idx !== question.correta && (
                        <XCircle size={18} />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <strong>{question.referencia}</strong>
                  <p className="muted" style={{ margin: 0 }}>
                    {question.curiosidade}
                  </p>
                  {selected === question.correta && !doubled && (
                    <button
                      className="btn btn-gold btn-full"
                      onClick={() => {
                        onDoubleDailyReward();
                        setDoubled(true);
                      }}
                    >
                      <Sparkles size={16} /> {getDailyChallengeText(locale, 'doubleReward')} (+{REWARD_DESAFIO_DIARIO_MOEDAS})
                    </button>
                  )}
                  <button className="btn btn-primary btn-full" onClick={onClose}>
                    {getDailyChallengeText(locale, 'backHome')}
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
