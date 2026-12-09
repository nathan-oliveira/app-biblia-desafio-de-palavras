import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Coins,
  Film,
  ShieldAlert,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BAU_SABEDORIA_MOEDAS,
  COST_SEGUNDA_CHANCE,
  COST_VER_REFERENCIA,
  REWARD_FASE_ESPECIAL_MOEDAS,
  SPECIAL_PHASE_TIMER_SECONDS,
} from '../data/gameConfig';
import { getCityForPhase } from '../data/journeyMapData';
import { PlayerProgress, Question, RankTier } from '../types/game';
import { canSkipPhaseInBlock, getSkipPhaseCost } from '../utils/economyLogic';
import { vibratePattern } from '../utils/haptics';
import { getQuestionForPhase } from '../utils/questionLoader';
import { getRankById, isSpecialPhase } from '../utils/rankLogic';
import { playSuccessChime } from '../utils/sound';
import {
  CelebrationIcon,
  ChestIcon,
  CoinIcon,
  ReferenceEyeIcon,
  ScissorsGoldIcon,
  SkipGoldIcon,
  SparkleStarIcon,
  StreakFlameIcon,
} from './GameIcons';
import LionMascot from './LionMascot';
import QuizTutorialOverlay from './QuizTutorialOverlay';

export interface QuizAnswerOutcome {
  pointsDelta: number;
  coinsEarned: number;
  promotedTo: RankTier | null;
  demotedTo: RankTier | null;
  earnedInvicto: boolean;
  unlockedChest: boolean;
}

interface QuizScreenProps {
  progress: PlayerProgress;
  onExitHome: (quizzesPlayedInSession: number) => void;
  onUseFiftyFifty: (cost: number, useInventory: boolean) => void;
  onUseReference: (cost: number, useInventory: boolean) => void;
  onSkipPhase: (cost: number, useInventory: boolean) => Promise<void>;
  onSecondChanceUsed: (costCoins: number) => void;
  onSubmitAnswer: (
    question: Question,
    isCorrect: boolean,
    usedHint: boolean,
    speedBonus: boolean
  ) => QuizAnswerOutcome;
  onAdvancePhase: (completedPhase: number) => Promise<void>;
  onRewardedAd: () => Promise<boolean>;
  onGrantBonusCoins: (coins: number) => void;
  onGrantHonorPoints: (pts: number) => void;
  onDoubleChest: () => void;
  showQuizTutorial?: boolean;
  onFinishQuizTutorial?: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({
  progress,
  onExitHome,
  onUseFiftyFifty,
  onUseReference,
  onSkipPhase,
  onSecondChanceUsed,
  onSubmitAnswer,
  onAdvancePhase,
  onRewardedAd,
  onGrantBonusCoins,
  onGrantHonorPoints,
  onDoubleChest,
  showQuizTutorial = false,
  onFinishQuizTutorial,
}: QuizScreenProps) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [showRefHint, setShowRefHint] = useState(false);
  const [usedHintThisPhase, setUsedHintThisPhase] = useState(false);
  const [secondChanceOffered, setSecondChanceOffered] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);
  const [outcome, setOutcome] = useState<QuizAnswerOutcome | null>(null);
  const [timerLeft, setTimerLeft] = useState(SPECIAL_PHASE_TIMER_SECONDS);
  const [quizzesInSession, setQuizzesInSession] = useState(0);
  const [doubledSpecialCoins, setDoubledSpecialCoins] = useState(false);
  const [claimedHonorBonus, setClaimedHonorBonus] = useState(false);
  const [doubledChest, setDoubledChest] = useState(false);

  const fase = progress.faseAtual;
  const special = isSpecialPhase(fase);
  const rank = getRankById(progress.patenteAtualId);
  const blockStep = ((fase - 1) % 10) + 1;
  const currentCity = getCityForPhase(fase);
  const mascotMood: 'idle' | 'happy' | 'sad' = outcome
    ? outcome.pointsDelta >= 0
      ? 'happy'
      : 'sad'
    : secondChanceOffered
    ? 'sad'
    : 'idle';

  useEffect(() => {
    let active = true;
    setLoading(true);
    getQuestionForPhase(fase).then((q) => {
      if (!active) return;
      setQuestion(q);
      setLoading(false);
      setSelected(null);
      setEliminatedIndices([]);
      setShowRefHint(false);
      setUsedHintThisPhase(false);
      setSecondChanceOffered(false);
      setTimeExpired(false);
      setOutcome(null);
      setTimerLeft(SPECIAL_PHASE_TIMER_SECONDS);
      setDoubledSpecialCoins(false);
      setClaimedHonorBonus(false);
      setDoubledChest(false);
    });
    return () => {
      active = false;
    };
  }, [fase]);

  useEffect(() => {
    if (!special || selected !== null || secondChanceOffered || loading) return;
    if (timerLeft <= 0) {
      setTimeExpired(true);
      setSecondChanceOffered(true);
      vibratePattern(progress.configuracoes.vibracaoAtiva, [60, 40, 60]);
      return;
    }
    const id = window.setInterval(() => {
      setTimerLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [special, selected, secondChanceOffered, loading, timerLeft, progress.configuracoes.vibracaoAtiva]);

  const handleSelectOption = (idx: number) => {
    if (!question || selected !== null || secondChanceOffered) return;
    setSelected(idx);
    const isCorrect = idx === question.correta;
    vibratePattern(progress.configuracoes.vibracaoAtiva, isCorrect ? 35 : [60, 40, 60]);

    if (!isCorrect) {
      setSecondChanceOffered(true);
      return;
    }

    const res = onSubmitAnswer(question, isCorrect, usedHintThisPhase, special && timerLeft > 0);
    playSuccessChime(progress.configuracoes.somAtivo, special || Boolean(res.promotedTo));
    setOutcome(res);
    setQuizzesInSession((c) => c + 1);
  };

  const handleSkipAfterError = async () => {
    if (!question) return;
    if (progress.moedasSabedoria >= skipCost) {
      setSecondChanceOffered(false);
      setQuizzesInSession((c) => c + 1);
      await onSkipPhase(skipCost, false);
      return;
    }
    const ok = await onRewardedAd();
    if (!ok) return;
    setSecondChanceOffered(false);
    setQuizzesInSession((c) => c + 1);
    await onSkipPhase(0, false);
  };

  const handleSecondChanceWithCoins = () => {
    if (progress.moedasSabedoria < COST_SEGUNDA_CHANCE) return;
    if (selected !== null) {
      setEliminatedIndices((prev) => (prev.includes(selected) ? prev : [...prev, selected]));
    }
    onSecondChanceUsed(COST_SEGUNDA_CHANCE);
    setTimeExpired(false);
    setTimerLeft(SPECIAL_PHASE_TIMER_SECONDS);
    setSecondChanceOffered(false);
    setSelected(null);
  };

  const handleSecondChanceWithAd = async () => {
    const ok = await onRewardedAd();
    if (!ok) return;
    if (selected !== null) {
      setEliminatedIndices((prev) => (prev.includes(selected) ? prev : [...prev, selected]));
    }
    onSecondChanceUsed(0);
    setTimeExpired(false);
    setTimerLeft(SPECIAL_PHASE_TIMER_SECONDS);
    setSecondChanceOffered(false);
    setSelected(null);
  };

  const handleFiftyFifty = async () => {
    if (!question || eliminatedIndices.length > 0 || selected !== null) return;
    const ok = await onRewardedAd();
    if (!ok) return;
    onUseFiftyFifty(0, false);
    const wrongIndices = question.alternativas
      .map((_, i) => i)
      .filter((i) => i !== question.correta);
    const toEliminate = wrongIndices.slice(0, Math.min(2, wrongIndices.length - 1));
    setEliminatedIndices(toEliminate);
    setUsedHintThisPhase(true);
  };

  const handleShowRef = async () => {
    if (showRefHint || selected !== null) return;
    const hasInv = progress.dicasDisponiveis.verReferencia > 0;
    if (!hasInv && progress.moedasSabedoria < COST_VER_REFERENCIA) {
      const ok = await onRewardedAd();
      if (!ok) return;
      onUseReference(0, false);
    } else {
      onUseReference(hasInv ? 0 : COST_VER_REFERENCIA, hasInv);
    }
    setShowRefHint(true);
    setUsedHintThisPhase(true);
  };

  const handleSkip = async () => {
    if (selected !== null) return;
    const canSkipWithCoinsOrInv = canSkipPhaseInBlock(progress);
    const cost = getSkipPhaseCost(fase);
    const hasInv = progress.dicasDisponiveis.pularFase > 0 && !special;

    // Se já usou o pulo grátis/moeda do bloco de 10 (ou está sem saldo), libera via anúncio premiado
    if (!canSkipWithCoinsOrInv || (!hasInv && progress.moedasSabedoria < cost)) {
      const ok = await onRewardedAd();
      if (!ok) return;
      await onSkipPhase(0, false);
      return;
    }
    await onSkipPhase(hasInv ? 0 : cost, hasInv);
  };

  const handleNext = async () => {
    await onAdvancePhase(fase);
  };

  const skipCost = getSkipPhaseCost(fase);
  const canSkip = canSkipPhaseInBlock(progress);
  const timerPct = Math.round((timerLeft / SPECIAL_PHASE_TIMER_SECONDS) * 100);

  return (
    <>
      <header className="row-between">
        <button
          className="hud-pill"
          onClick={() => onExitHome(quizzesInSession)}
          style={{ cursor: 'pointer', color: 'var(--text)' }}
        >
          <ArrowLeft size={16} /> Início
        </button>

        <div style={{ textAlign: 'center' }}>
          <strong className="display-serif text-gold" style={{ fontSize: '0.96em' }}>{currentCity.name}</strong>
          <div className="muted" style={{ fontSize: '0.72em' }}>
            {rank.tituloCompleto}
          </div>
        </div>

        <div className="row-center">
          <span className="hud-pill tabular" style={{ padding: '5px 10px' }}>
            <StreakFlameIcon size={15} /> {progress.streakAtual}
          </span>
          <span className="hud-pill hud-pill-gold tabular" style={{ padding: '5px 10px' }}>
            <CoinIcon size={16} /> {progress.moedasSabedoria}
          </span>
        </div>
      </header>

      <div className="step-dots" aria-label={`Etapa ${blockStep} de 10`}>
        {Array.from({ length: 10 }, (_, idx) => {
          const stepNum = idx + 1;
          const cls =
            stepNum === blockStep
              ? 'step-dot active'
              : stepNum < blockStep
              ? 'step-dot done'
              : 'step-dot';
          return <span key={stepNum} className={cls} />;
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <LionMascot
          mood={mascotMood}
          ringPct={special ? timerPct : blockStep * 10}
          size={86}
        />
        {special && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 'min(100%, 240px)' }}>
            <div
              className="badge tabular"
              style={{
                whiteSpace: 'nowrap',
                padding: '6px 14px',
                fontSize: '0.84em',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4)',
                ...(timerLeft <= 5
                  ? {
                      background: 'rgba(69, 10, 10, 0.92)',
                      borderColor: '#f87171',
                      color: '#fecaca',
                    }
                  : {
                      background: 'rgba(18, 16, 32, 0.92)',
                      borderColor: 'var(--border-glow)',
                      color: 'var(--gold-bright)',
                    }),
              }}
            >
              {timerLeft <= 0 ? (
                <>
                  <Clock size={14} />
                  <strong>Tempo esgotado!</strong>
                </>
              ) : (
                <>
                  <SparkleStarIcon size={14} />
                  <span>Especial 2x</span>
                  <span style={{ opacity: 0.5 }}>•</span>
                  <Clock size={14} />
                  <strong>{timerLeft}s</strong>
                </>
              )}
            </div>
            {timerLeft > 0 && (
              <div className="timer-track" style={{ height: 6, background: 'rgba(18, 16, 32, 0.85)', border: '1px solid var(--border)' }}>
                <div
                  className={`timer-fill ${timerLeft <= 5 ? 'urgent' : ''}`}
                  style={{ width: `${timerPct}%` }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {loading || !question ? (
        <div className="card">Carregando desafio bíblico...</div>
      ) : (
        <div className="quiz-body question-enter" key={fase}>
          <section data-quiz-tour="question" className="question-card-pro">
            <div className="question-card-banner">
              <span className="tabular">
                Fase {fase} • {question.categoria}
              </span>
              <span className="difficulty-pill">
                {question.dificuldade === 1
                  ? 'Fácil'
                  : question.dificuldade === 2
                  ? 'Médio'
                  : 'Difícil'}
              </span>
            </div>
            <div className="question-card-body">
              <h2 className="question-text" style={{ margin: 0, fontSize: '1.16em', lineHeight: 1.48, fontWeight: 700 }}>
                {question.pergunta}
              </h2>
              {showRefHint && (
                <div className="badge badge-gold">
                  <BookOpen size={14} /> Referência: {question.referencia}
                </div>
              )}
            </div>
          </section>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {question.alternativas.map((alt, idx) => {
              const isEliminated = eliminatedIndices.includes(idx);
              let cls = 'option-btn';
              if (isEliminated) cls += ' eliminated';
              else if (outcome) {
                if (idx === question.correta) cls += ' correct';
                else if (idx === selected) cls += ' wrong';
              } else if (secondChanceOffered && idx === selected) {
                cls += ' wrong';
              }

              return (
                <button
                  key={idx}
                  className={cls}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isEliminated || selected !== null || secondChanceOffered}
                >
                  <span className="option-main">
                    <span className="option-letter">{OPTION_LETTERS[idx] ?? idx + 1}</span>
                    <span>{alt}</span>
                  </span>
                  {outcome && idx === question.correta && <CheckCircle2 size={19} />}
                  {(outcome || secondChanceOffered) &&
                    idx === selected &&
                    idx !== question.correta && <XCircle size={19} />}
                </button>
              );
            })}
          </div>

          {selected === null && !secondChanceOffered && (
            <div data-quiz-tour="powerups" className="grid-3 quiz-footer-dock">
              <button
                className="powerup-btn"
                onClick={handleFiftyFifty}
                disabled={eliminatedIndices.length > 0}
              >
                <span className="powerup-badge tabular">
                  <Film size={11} />
                </span>
                <span className="dock-icon-wrap">
                  <ScissorsGoldIcon size={20} />
                </span>
                <span>50/50</span>
              </button>

              <button
                className="powerup-btn"
                onClick={handleShowRef}
                disabled={showRefHint}
              >
                <span className="powerup-badge tabular" style={{ color: 'var(--cyan)' }}>
                  {progress.dicasDisponiveis.verReferencia > 0 ? (
                    `x${progress.dicasDisponiveis.verReferencia}`
                  ) : progress.moedasSabedoria >= COST_VER_REFERENCIA ? (
                    `${COST_VER_REFERENCIA}m`
                  ) : (
                    <Film size={11} />
                  )}
                </span>
                <span className="dock-icon-wrap cyan">
                  <ReferenceEyeIcon size={20} />
                </span>
                <span>Referência</span>
              </button>

              <button
                className="powerup-btn"
                onClick={handleSkip}
              >
                <span className="powerup-badge tabular">
                  {!canSkip ? (
                    <Film size={11} />
                  ) : progress.dicasDisponiveis.pularFase > 0 && !special ? (
                    `x${progress.dicasDisponiveis.pularFase}`
                  ) : progress.moedasSabedoria >= skipCost ? (
                    `${skipCost}m`
                  ) : (
                    <Film size={11} />
                  )}
                </span>
                <span className="dock-icon-wrap">
                  <SkipGoldIcon size={20} />
                </span>
                <span>Pular</span>
              </button>
            </div>
          )}

          {secondChanceOffered && (
            <div
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                borderColor: 'var(--danger)',
              }}
            >
              <div className="row-center">
                <ShieldAlert size={20} color="var(--danger)" />
                <strong>{timeExpired ? 'Tempo esgotado!' : 'Resposta incorreta!'}</strong>
              </div>
              <p className="muted" style={{ margin: 0 }}>
                Escolha uma opção para continuar:
              </p>
              {progress.moedasSabedoria < COST_SEGUNDA_CHANCE ||
              (progress.tentativasSegundaChance ?? 0) >= 5 ? (
                <button className="btn btn-gold btn-full" onClick={handleSecondChanceWithAd}>
                  <Film size={16} /> Tentar Novamente
                </button>
              ) : (
                <button className="btn btn-primary btn-full" onClick={handleSecondChanceWithCoins}>
                  <Coins size={16} /> Tentar ({COST_SEGUNDA_CHANCE}m)
                </button>
              )}
              <button className="btn btn-secondary btn-full" onClick={handleSkipAfterError}>
                {progress.moedasSabedoria >= skipCost ? (
                  <>
                    <SkipGoldIcon size={17} /> Pular para Próxima Fase ({skipCost}m)
                  </>
                ) : (
                  <>
                    <Film size={15} /> Pular para Próxima Fase
                  </>
                )}
              </button>
            </div>
          )}

          {outcome && (
            <div className="card card-hero" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="row-between" style={{ gap: 8, flexWrap: 'wrap' }}>
                <strong
                  className="tabular"
                  style={{
                    color: outcome.pointsDelta >= 0 ? 'var(--success)' : 'var(--danger)',
                    fontSize: '0.86em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {outcome.pointsDelta >= 0
                    ? `Correto! +${outcome.pointsDelta} pts • +${outcome.coinsEarned} moedas`
                    : `Incorreto (${outcome.pointsDelta} pts)`}
                </strong>
                <span
                  className="badge badge-gold"
                  style={{ whiteSpace: 'nowrap', flexShrink: 0, fontSize: '0.74em', padding: '4px 9px' }}
                >
                  {question.referencia}
                </span>
              </div>

              <p className="muted" style={{ margin: 0 }}>
                {question.curiosidade}
              </p>

              {outcome.promotedTo && (
                <div className="badge badge-gold">
                  <Trophy size={15} /> Subiu para {outcome.promotedTo.tituloCompleto}
                  {outcome.earnedInvicto ? ' (Selo Invicto!)' : ''}!
                </div>
              )}

              {outcome.demotedTo && (
                <div className="badge" style={{ color: 'var(--danger)' }}>
                  Rebaixado para {outcome.demotedTo.tituloCompleto}
                </div>
              )}

              {outcome.unlockedChest && (
                <div
                  className="card"
                  style={{
                    background: 'var(--bg-muted)',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div className="row-center">
                    <ChestIcon size={22} />
                    <strong>Baú de Sabedoria (Bloco de 25 Fases)!</strong>
                  </div>
                  <span className="muted">
                    Você ganhou +{BAU_SABEDORIA_MOEDAS} moedas + 1 dica 50/50 pela sua precisão!
                  </span>
                  {!doubledChest && (
                    <button
                      className="btn btn-gold btn-full"
                      onClick={async () => {
                        const ok = await onRewardedAd();
                        if (ok) {
                          onDoubleChest();
                          setDoubledChest(true);
                        }
                      }}
                    >
                      <Film size={16} /> Abrir Baú em Dobro
                    </button>
                  )}
                </div>
              )}

              {outcome.pointsDelta > 0 && special && (
                <div className="grid-2" style={{ gap: 8 }}>
                  {!doubledSpecialCoins && (
                    <button
                      className="btn btn-gold"
                      style={{
                        padding: '11px 6px',
                        fontSize: '0.8em',
                        gap: 5,
                        whiteSpace: 'nowrap',
                      }}
                      onClick={async () => {
                        const ok = await onRewardedAd();
                        if (ok) {
                          onGrantBonusCoins(REWARD_FASE_ESPECIAL_MOEDAS);
                          setDoubledSpecialCoins(true);
                        }
                      }}
                    >
                      <Film size={14} /> 2x Moedas (+{REWARD_FASE_ESPECIAL_MOEDAS})
                    </button>
                  )}
                  {!claimedHonorBonus && (
                    <button
                      className="btn btn-gold"
                      style={{
                        padding: '11px 6px',
                        fontSize: '0.8em',
                        gap: 5,
                        whiteSpace: 'nowrap',
                      }}
                      onClick={async () => {
                        const ok = await onRewardedAd();
                        if (ok) {
                          onGrantHonorPoints(25);
                          setClaimedHonorBonus(true);
                        }
                      }}
                    >
                      <Sparkles size={14} /> Honra (+25 pts)
                    </button>
                  )}
                </div>
              )}

              {!special && outcome.pointsDelta > 0 && !claimedHonorBonus && progress.pontosPatente > 0 && (
                <button
                  className="btn btn-bonus btn-full"
                  onClick={async () => {
                    const ok = await onRewardedAd();
                    if (ok) {
                      onGrantHonorPoints(25);
                      setClaimedHonorBonus(true);
                    }
                  }}
                  style={{ justifyContent: 'space-between' }}
                >
                  <span className="row-center" style={{ gap: 8 }}>
                    <SparkleStarIcon size={17} />
                    <span>
                      Bônus de Honra <strong className="text-gold">(+25 pts)</strong>
                    </span>
                  </span>
                  <span
                    className="badge"
                    style={{
                      padding: '3px 9px',
                      fontSize: '0.76em',
                      background: 'rgba(56, 189, 248, 0.18)',
                      borderColor: 'rgba(56, 189, 248, 0.45)',
                      color: 'var(--cyan)',
                    }}
                  >
                    <Film size={12} /> Vídeo
                  </span>
                </button>
              )}

              <button
                className="btn btn-victory btn-cta-shimmer btn-full"
                onClick={handleNext}
                style={{ justifyContent: 'space-between' }}
              >
                <CelebrationIcon size={25} />
                <span className="display-serif">Próxima Fase</span>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'rgba(28, 17, 4, 0.14)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ArrowRight size={16} strokeWidth={2.6} />
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {fase === 1 && showQuizTutorial && !loading && question && onFinishQuizTutorial && (
        <QuizTutorialOverlay onFinish={onFinishQuizTutorial} />
      )}
    </>
  );
}
