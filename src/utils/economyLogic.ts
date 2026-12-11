import {
  ACHIEVEMENTS,
  BAU_SABEDORIA_MOEDAS,
  BAU_SABEDORIA_PRECISAO_MIN,
  COST_PULAR_FASE,
  COST_PULAR_FASE_ESPECIAL,
  MAX_ERROS_RECENTES,
  MAX_HISTORICO_RECENTE,
  MAX_MOEDAS,
} from '../data/gameConfig';
import { Achievement, PlayerProgress } from '../types/game';
import { getRankById, isSpecialPhase } from './rankLogic';

export function addCoins(current: number, delta: number): number {
  return Math.min(MAX_MOEDAS, Math.max(0, current + delta));
}

export function pushUniqueCapped(list: number[], id: number, maxLen: number): number[] {
  const next = [id, ...list.filter((item) => item !== id)];
  return next.slice(0, maxLen);
}

export function isNovoTestamentoCategory(categoria: string): boolean {
  const norm = categoria.toLowerCase();
  return (
    norm.includes('evangelho') ||
    norm.includes('gospel') ||
    norm.includes('evangelio') ||
    norm.includes('évangile') ||
    norm.includes('evangile') ||
    norm.includes('atos') ||
    norm.includes('acts') ||
    norm.includes('hechos') ||
    norm.includes('actes') ||
    norm.includes('carta') ||
    norm.includes('letter') ||
    norm.includes('epístola') ||
    norm.includes('epistola') ||
    norm.includes('epistle') ||
    norm.includes('epístoles') ||
    norm.includes('epistolas') ||
    norm.includes('épitre') ||
    norm.includes('epitre') ||
    norm.includes('apocalipse') ||
    norm.includes('revelation') ||
    norm.includes('apocalipsis') ||
    norm.includes('apocalypse') ||
    norm.includes('novo testamento') ||
    norm.includes('new testament') ||
    norm.includes('nuevo testamento') ||
    norm.includes('nouveau testament')
  );
}

export function getSkipPhaseCost(fase: number): number {
  return isSpecialPhase(fase) ? COST_PULAR_FASE_ESPECIAL : COST_PULAR_FASE;
}

export function canSkipPhaseInBlock(progress: PlayerProgress): boolean {
  return progress.blocoAtual.pulosNoBloco10 < 1;
}

export function evaluateBlock25Chest(
  progress: PlayerProgress,
  completedPhase: number
): { progress: PlayerProgress; unlockedChest: boolean } {
  if (completedPhase <= 0 || completedPhase % 25 !== 0) {
    return { progress, unlockedChest: false };
  }

  const { acertosNoBloco25, respondidasNoBloco25, usouPuloNoBloco25 } = progress.blocoAtual;
  const accuracy = respondidasNoBloco25 > 0 ? acertosNoBloco25 / respondidasNoBloco25 : 0;
  const unlockedChest = !usouPuloNoBloco25 && accuracy >= BAU_SABEDORIA_PRECISAO_MIN;

  const updated: PlayerProgress = {
    ...progress,
    moedasSabedoria: unlockedChest
      ? addCoins(progress.moedasSabedoria, BAU_SABEDORIA_MOEDAS)
      : progress.moedasSabedoria,
    dicasDisponiveis: unlockedChest
      ? {
          ...progress.dicasDisponiveis,
          eliminarDuas: progress.dicasDisponiveis.eliminarDuas + 1,
        }
      : progress.dicasDisponiveis,
    blocoAtual: {
      ...progress.blocoAtual,
      acertosNoBloco25: 0,
      respondidasNoBloco25: 0,
      usouPuloNoBloco25: false,
    },
  };

  return { progress: updated, unlockedChest };
}

export function evaluateAchievements(progress: PlayerProgress): {
  progress: PlayerProgress;
  newlyUnlocked: Achievement[];
} {
  const unlockedSet = new Set(progress.conquistasDesbloqueadas);
  const newlyUnlocked: Achievement[] = [];
  const currentRank = getRankById(progress.patenteAtualId);

  const checks: Record<string, boolean> = {
    primeiro_passo: progress.maiorFaseAlcancada >= 2 || progress.estatisticas.totalAcertos >= 1,
    imbativel: progress.melhorStreak >= 15,
    conhecedor_evangelhos: progress.estatisticas.acertosNovoTestamento >= 100,
    veterano: progress.maiorFaseAlcancada >= 500,
    lenda_biblica: currentRank.tier >= 7,
  };

  let coins = progress.moedasSabedoria;
  for (const ach of ACHIEVEMENTS) {
    if (!unlockedSet.has(ach.id) && checks[ach.id]) {
      unlockedSet.add(ach.id);
      newlyUnlocked.push(ach);
      coins = addCoins(coins, ach.recompensaMoedas);
    }
  }

  return {
    progress: {
      ...progress,
      moedasSabedoria: coins,
      conquistasDesbloqueadas: Array.from(unlockedSet),
    },
    newlyUnlocked,
  };
}

export function recordQuestionHistory(
  progress: PlayerProgress,
  questionId: number,
  isCorrect: boolean
): PlayerProgress {
  const historicoRecenteIds = pushUniqueCapped(
    progress.historicoRecenteIds,
    questionId,
    MAX_HISTORICO_RECENTE
  );
  const errosRecentesIds = isCorrect
    ? progress.errosRecentesIds
    : pushUniqueCapped(progress.errosRecentesIds, questionId, MAX_ERROS_RECENTES);

  return {
    ...progress,
    historicoRecenteIds,
    errosRecentesIds,
  };
}
