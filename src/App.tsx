import { useEffect, useState } from 'react';
import AchievementsModal from './components/AchievementsModal';
import BiblicalBackdrop from './components/BiblicalBackdrop';
import DailyChallengeModal from './components/DailyChallengeModal';
import HomeScreen from './components/HomeScreen';
import JourneyMapModal from './components/JourneyMapModal';
import OnboardingTour from './components/OnboardingTour';
import QuizScreen, { QuizAnswerOutcome } from './components/QuizScreen';
import RanksModal from './components/RanksModal';
import ReviewErrorsModal from './components/ReviewErrorsModal';
import SettingsModal from './components/SettingsModal';
import LocaleSelectionModal from './components/LocaleSelectionModal';
import {
  BAU_SABEDORIA_MOEDAS,
  MAX_PRESENTES_DIA,
  PRESENTE_HOME_MOEDAS,
  REWARD_DESAFIO_DIARIO_MOEDAS,
  REWARD_FASE_ESPECIAL_MOEDAS,
  REWARD_FASE_NORMAL_MOEDAS,
} from './data/gameConfig';
import {
  hideMenuBanner,
  initAdMob,
  maybeShowExitOrErrorInterstitial,
  maybeShowQuizInterstitial,
  maybeShowThirdErrorInterstitial,
  showMenuBanner,
  showRewardedAd,
} from './services/admob';
import './styles/app.css';
import { PlayerProgress, Question } from './types/game';
import {
  addCoins,
  evaluateAchievements,
  evaluateBlock25Chest,
  isNovoTestamentoCategory,
  recordQuestionHistory,
} from './utils/economyLogic';
import {
  applyCorrectRankUpdate,
  applyWrongRankUpdate,
  calculateAnswerPoints,
  getRankById,
  isSpecialPhase,
} from './utils/rankLogic';
import {
  getTodayKey,
  importProgressBase64,
  loadProgress,
  resetProgress,
  saveProgress,
} from './utils/storage';
import { getSystemLocale, t } from './i18n';

type ActiveModal = 'map' | 'daily' | 'ranks' | 'achievements' | 'review' | 'settings' | null;

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [inQuiz, setInQuiz] = useState(false);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [giftBusy, setGiftBusy] = useState(false);
  const [doubledAchIds, setDoubledAchIds] = useState<string[]>([]);
  const [tourStep, setTourStep] = useState(0);
  const [isBooting, setIsBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);

  useEffect(() => {
    let progressValue = 0;
    const interval = window.setInterval(() => {
      progressValue = Math.min(100, progressValue + 5);
      setBootProgress(progressValue);
      if (progressValue >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setIsBooting(false), 180);
      }
    }, 45);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    void initAdMob();
  }, []);

  useEffect(() => {
    if (isBooting) {
      void hideMenuBanner();
    } else if (inQuiz) {
      void hideMenuBanner();
    } else {
      void showMenuBanner();
    }
  }, [inQuiz, isBooting]);

  const commitProgress = (next: PlayerProgress) => {
    setProgress(next);
    saveProgress(next);
  };

  const handleClaimHomeGift = async () => {
    if (giftBusy || progress.presenteDiario.usosHoje >= MAX_PRESENTES_DIA) return;
    setGiftBusy(true);
    const ok = await showRewardedAd();
    setGiftBusy(false);
    if (!ok) return;

    const today = getTodayKey();
    const next: PlayerProgress = {
      ...progress,
      moedasSabedoria: addCoins(progress.moedasSabedoria, PRESENTE_HOME_MOEDAS),
      presenteDiario: {
        ultimaData: today,
        usosHoje: progress.presenteDiario.usosHoje + 1,
      },
    };
    commitProgress(next);
  };

  const handleUseFiftyFifty = (cost: number, useInventory: boolean) => {
    commitProgress({
      ...progress,
      moedasSabedoria: addCoins(progress.moedasSabedoria, -cost),
      dicasDisponiveis: {
        ...progress.dicasDisponiveis,
        eliminarDuas: useInventory
          ? Math.max(0, progress.dicasDisponiveis.eliminarDuas - 1)
          : progress.dicasDisponiveis.eliminarDuas,
      },
    });
  };

  const handleUseReference = (cost: number, useInventory: boolean) => {
    commitProgress({
      ...progress,
      moedasSabedoria: addCoins(progress.moedasSabedoria, -cost),
      dicasDisponiveis: {
        ...progress.dicasDisponiveis,
        verReferencia: useInventory
          ? Math.max(0, progress.dicasDisponiveis.verReferencia - 1)
          : progress.dicasDisponiveis.verReferencia,
      },
    });
  };

  const handleSkipPhase = async (cost: number, useInventory: boolean) => {
    const nextPhase = progress.faseAtual + 1;
    const isNewBlock10 = Math.floor((nextPhase - 1) / 10) > Math.floor((progress.faseAtual - 1) / 10);

    const next: PlayerProgress = {
      ...progress,
      faseAtual: nextPhase,
      maiorFaseAlcancada: Math.max(progress.maiorFaseAlcancada, nextPhase),
      fasesSemPulo: 0,
      moedasSabedoria: addCoins(progress.moedasSabedoria, -cost),
      dicasDisponiveis: {
        ...progress.dicasDisponiveis,
        pularFase: useInventory
          ? Math.max(0, progress.dicasDisponiveis.pularFase - 1)
          : progress.dicasDisponiveis.pularFase,
      },
      blocoAtual: {
        ...progress.blocoAtual,
        pulosNoBloco10: isNewBlock10 ? 0 : progress.blocoAtual.pulosNoBloco10 + 1,
        usouPuloNoBloco25: true,
        respondidasNoBloco25: progress.blocoAtual.respondidasNoBloco25 + 1,
      },
    };

    const { progress: afterChest } = evaluateBlock25Chest(next, progress.faseAtual);
    const { progress: afterAch } = evaluateAchievements(afterChest);
    commitProgress(afterAch);
    await maybeShowQuizInterstitial(progress.faseAtual);
  };

  const handleSecondChanceUsed = (costCoins: number) => {
    if (costCoins <= 0) {
      commitProgress({
        ...progress,
        tentativasSegundaChance: 0,
      });
      return;
    }
    commitProgress({
      ...progress,
      moedasSabedoria: addCoins(progress.moedasSabedoria, -costCoins),
      tentativasSegundaChance: (progress.tentativasSegundaChance ?? 0) + 1,
    });
  };

  const handleSubmitAnswer = (
    question: Question,
    isCorrect: boolean,
    usedHint: boolean,
    speedBonus: boolean
  ): QuizAnswerOutcome => {
    const special = isSpecialPhase(question.fase);
    const currentRank = getRankById(progress.patenteAtualId);

    let updated: PlayerProgress = {
      ...progress,
      fasesSemPulo: progress.fasesSemPulo + 1,
      estatisticas: {
        ...progress.estatisticas,
        totalRespondidas: progress.estatisticas.totalRespondidas + 1,
        totalAcertos: progress.estatisticas.totalAcertos + (isCorrect ? 1 : 0),
        totalErros: progress.estatisticas.totalErros + (isCorrect ? 0 : 1),
        acertosNovoTestamento:
          progress.estatisticas.acertosNovoTestamento +
          (isCorrect && isNovoTestamentoCategory(question.categoria) ? 1 : 0),
      },
      blocoAtual: {
        ...progress.blocoAtual,
        acertosNoBloco25: progress.blocoAtual.acertosNoBloco25 + (isCorrect ? 1 : 0),
        respondidasNoBloco25: progress.blocoAtual.respondidasNoBloco25 + 1,
      },
    };

    updated = recordQuestionHistory(updated, question.id, isCorrect);

    let pointsDelta = 0;
    let coinsEarned = 0;
    let rankRes;

    if (isCorrect) {
      const nextStreak = progress.streakAtual + 1;
      updated.streakAtual = nextStreak;
      updated.melhorStreak = Math.max(progress.melhorStreak, nextStreak);

      pointsDelta = calculateAnswerPoints({
        usedHint,
        streakAfterAnswer: nextStreak,
        isSpecial: special,
        difficulty: question.dificuldade,
        currentRank,
      });
      if (speedBonus) {
        pointsDelta += 10;
      }

      coinsEarned = special ? REWARD_FASE_ESPECIAL_MOEDAS : REWARD_FASE_NORMAL_MOEDAS;
      updated.moedasSabedoria = addCoins(updated.moedasSabedoria, coinsEarned);
      rankRes = applyCorrectRankUpdate(updated, pointsDelta);
    } else {
      pointsDelta = -15;
      rankRes = applyWrongRankUpdate(updated);
      void maybeShowThirdErrorInterstitial();
    }

    const { progress: afterChest, unlockedChest } = evaluateBlock25Chest(
      rankRes.progress,
      question.fase
    );
    const { progress: afterAch } = evaluateAchievements(afterChest);

    commitProgress(afterAch);

    return {
      pointsDelta,
      coinsEarned,
      promotedTo: rankRes.promotedTo,
      demotedTo: rankRes.demotedTo,
      earnedInvicto: rankRes.earnedInvictoBadge,
      unlockedChest,
    };
  };

  const handleAdvancePhase = async (completedPhase: number) => {
    const nextPhase = completedPhase + 1;
    const isNewBlock10 = Math.floor((nextPhase - 1) / 10) > Math.floor((completedPhase - 1) / 10);

    commitProgress({
      ...progress,
      faseAtual: nextPhase,
      maiorFaseAlcancada: Math.max(progress.maiorFaseAlcancada, nextPhase),
      blocoAtual: {
        ...progress.blocoAtual,
        pulosNoBloco10: isNewBlock10 ? 0 : progress.blocoAtual.pulosNoBloco10,
      },
    });

    await maybeShowQuizInterstitial(completedPhase);
  };

  const handleExitQuiz = async (quizzesPlayedInSession: number) => {
    setInQuiz(false);
    await maybeShowExitOrErrorInterstitial(quizzesPlayedInSession);
  };

  const handleGrantBonusCoins = (coins: number) => {
    commitProgress({
      ...progress,
      moedasSabedoria: addCoins(progress.moedasSabedoria, coins),
    });
  };

  const handleGrantHonorPoints = (pts: number) => {
    const res = applyCorrectRankUpdate(progress, pts);
    const { progress: afterAch } = evaluateAchievements(res.progress);
    commitProgress(afterAch);
  };

  const handleDoubleChest = () => {
    commitProgress({
      ...progress,
      moedasSabedoria: addCoins(progress.moedasSabedoria, BAU_SABEDORIA_MOEDAS),
      dicasDisponiveis: {
        ...progress.dicasDisponiveis,
        eliminarDuas: progress.dicasDisponiveis.eliminarDuas + 1,
      },
    });
  };

  const handleCompleteDaily = (questionId: number, isCorrect: boolean, isExtraRound: boolean) => {
    const today = getTodayKey();
    const coins = isCorrect ? REWARD_DESAFIO_DIARIO_MOEDAS : 0;
    let next = recordQuestionHistory(progress, questionId, isCorrect);
    next = {
      ...next,
      moedasSabedoria: addCoins(next.moedasSabedoria, coins),
      desafioDiario: {
        ultimaData: today,
        diasSeguidos:
          !isExtraRound && !progress.desafioDiario.concluidoHoje
            ? progress.desafioDiario.diasSeguidos + 1
            : progress.desafioDiario.diasSeguidos,
        concluidoHoje: true,
        rodadaExtraUsadaHoje: isExtraRound ? true : progress.desafioDiario.rodadaExtraUsadaHoje,
      },
    };
    const { progress: afterAch } = evaluateAchievements(next);
    commitProgress(afterAch);
  };

  const handleDoubleAchievement = async (achId: string, coins: number) => {
    const ok = await showRewardedAd();
    if (!ok) return;
    setDoubledAchIds((prev) => [...prev, achId]);
    handleGrantBonusCoins(coins);
  };

  const handleResolvedReview = (questionId: number) => {
    commitProgress({
      ...progress,
      errosRecentesIds: progress.errosRecentesIds.filter((id) => id !== questionId),
    });
  };

  const handleSelectLocale = (idioma: import('./i18n').AppLocale) => {
    commitProgress({
      ...progress,
      configuracoes: {
        ...progress.configuracoes,
        idioma,
        idiomaSelecionado: true,
      },
    });
  };

  const localeSelectionRequired =
    !progress.configuracoes.idiomaSelecionado && getSystemLocale() === null;

  const themeClass = `theme-${progress.configuracoes.tema}`;
  const fontClass = `font-${progress.configuracoes.tamanhoFonte}`;

  if (isBooting) {
    return (
      <div
        className={`app-shell ${themeClass} ${fontClass}`}
        style={{
          width: '100%',
          minHeight: '100dvh',
          backgroundImage:
            "linear-gradient(rgba(9, 11, 20, 0.08), rgba(9, 11, 20, 0.18)), url('./assets/banner-loading.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: '24px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 380,
            background: 'rgba(9, 11, 20, 0.88)',
            border: '2px solid rgba(245, 196, 81, 0.58)',
            borderRadius: 18,
            padding: '12px 16px',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            gap: 7,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 14,
              fontWeight: 900,
              color: '#ffe08a',
            }}
          >
            <span>{t(progress.configuracoes.idioma, 'common.loading')}</span>
            <span>{bootProgress}%</span>
          </div>
          <div
            style={{
              width: '100%',
              height: 11,
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.16)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${bootProgress}%`,
                height: '100%',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #e0a636, #ffe08a)',
                transition: 'width 0.06s linear',
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`app-shell ${themeClass} ${fontClass}`}>
      <BiblicalBackdrop
        sceneSeed={inQuiz ? progress.faseAtual - 1 : 0}
        tema={progress.configuracoes.tema}
      />
      <main className={`app-container ${inQuiz ? 'quiz-mode' : ''}`}>
        {inQuiz ? (
          <QuizScreen
            progress={progress}
            onExitHome={handleExitQuiz}
            onUseFiftyFifty={handleUseFiftyFifty}
            onUseReference={handleUseReference}
            onSkipPhase={handleSkipPhase}
            onSecondChanceUsed={handleSecondChanceUsed}
            onSubmitAnswer={handleSubmitAnswer}
            onAdvancePhase={handleAdvancePhase}
            onRewardedAd={showRewardedAd}
            onGrantBonusCoins={handleGrantBonusCoins}
            onGrantHonorPoints={handleGrantHonorPoints}
            onDoubleChest={handleDoubleChest}
            showQuizTutorial={!progress.tutorialQuizConcluido}
            onFinishQuizTutorial={() =>
              commitProgress({ ...progress, tutorialQuizConcluido: true })
            }
          />
        ) : (
          <HomeScreen
            progress={progress}
            onStartQuiz={() => setInQuiz(true)}
            onOpenMap={() => setModal('map')}
            onOpenDaily={() => setModal('daily')}
            onOpenRanks={() => setModal('ranks')}
            onOpenAchievements={() => setModal('achievements')}
            onOpenReviewErrors={() => setModal('review')}
            onOpenSettings={() => setModal('settings')}
            onClaimHomeGift={handleClaimHomeGift}
            giftBusy={giftBusy}
          />
        )}
      </main>

      {modal === 'map' && (
        <JourneyMapModal
          progress={progress}
          locale={progress.configuracoes.idioma}
          showGuide={!progress.tutoriaisMenus.mapa}
          highlightClose={!progress.tutorialConcluido && progress.tutoriaisMenus.mapa}
          onDismissGuide={() =>
            commitProgress({
              ...progress,
              tutoriaisMenus: { ...progress.tutoriaisMenus, mapa: true },
            })
          }
          onPlayFromMap={() => setInQuiz(true)}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'daily' && (
        <DailyChallengeModal
          progress={progress}
          onCompleteDaily={handleCompleteDaily}
          onDoubleDailyReward={async () => {
            const ok = await showRewardedAd();
            if (ok) handleGrantBonusCoins(REWARD_DESAFIO_DIARIO_MOEDAS);
          }}
          onUnlockExtraRound={showRewardedAd}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'ranks' && (
        <RanksModal
          progress={progress}
          locale={progress.configuracoes.idioma}
          showGuide={!progress.tutoriaisMenus.patentes}
          highlightClose={!progress.tutorialConcluido && progress.tutoriaisMenus.patentes}
          onDismissGuide={() =>
            commitProgress({
              ...progress,
              tutoriaisMenus: { ...progress.tutoriaisMenus, patentes: true },
            })
          }
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'achievements' && (
        <AchievementsModal
          progress={progress}
          locale={progress.configuracoes.idioma}
          doubledIds={doubledAchIds}
          showGuide={!progress.tutoriaisMenus.conquistas}
          highlightClose={!progress.tutorialConcluido && progress.tutoriaisMenus.conquistas}
          onDismissGuide={() =>
            commitProgress({
              ...progress,
              tutoriaisMenus: { ...progress.tutoriaisMenus, conquistas: true },
            })
          }
          onDoubleAchievement={handleDoubleAchievement}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'review' && (
        <ReviewErrorsModal
          errorIds={progress.errosRecentesIds}
          locale={progress.configuracoes.idioma}
          vibracaoAtiva={progress.configuracoes.vibracaoAtiva}
          somAtivo={progress.configuracoes.somAtivo}
          showGuide={!progress.tutoriaisMenus.revisao}
          highlightClose={!progress.tutorialConcluido && progress.tutoriaisMenus.revisao}
          onDismissGuide={() =>
            commitProgress({
              ...progress,
              tutoriaisMenus: { ...progress.tutoriaisMenus, revisao: true },
            })
          }
          onResolvedQuestion={handleResolvedReview}
          onClose={() => {
            setModal(null);
            if (!progress.tutorialConcluido && tourStep === 8) {
              setTourStep(9);
            }
          }}
        />
      )}

      {modal === 'settings' && (
        <SettingsModal
          progress={progress}
          onUpdateSettings={(partial) =>
            commitProgress({
              ...progress,
              configuracoes: { ...progress.configuracoes, ...partial },
            })
          }
          onImportBase64={(code) => {
            const restored = importProgressBase64(code);
            if (!restored) return false;
            setProgress(restored);
            return true;
          }}
          onReplayTutorial={() => {
            setModal(null);
            setTourStep(0);
            commitProgress({
              ...progress,
              tutorialConcluido: false,
              tutorialQuizConcluido: false,
              tutoriaisMenus: {
                mapa: false,
                patentes: false,
                conquistas: false,
                revisao: false,
              },
            });
          }}
          onResetAll={() => setProgress(resetProgress())}
          onClose={() => setModal(null)}
        />
      )}

      {localeSelectionRequired && (
        <LocaleSelectionModal
          locale={progress.configuracoes.idioma}
          onSelect={handleSelectLocale}
        />
      )}

      {!inQuiz && !modal && !progress.tutorialConcluido && !localeSelectionRequired && (
        <OnboardingTour
          locale={progress.configuracoes.idioma}
          stepIndex={tourStep}
          onStepChange={setTourStep}
          onSelectDockMenu={(menu) => {
            if (menu !== 'review') {
              setTourStep((s) => s + 1);
            }
            setModal(menu);
          }}
          onStartFirstPhase={() => {
            setTourStep(0);
            commitProgress({ ...progress, tutorialConcluido: true });
            setInQuiz(true);
          }}
          onFinish={() => {
            setTourStep(0);
            commitProgress({ ...progress, tutorialConcluido: true });
          }}
        />
      )}
    </div>
  );
}
