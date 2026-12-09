import { RANK_TIERS } from '../data/gameConfig';
import { PlayerProgress, RankTier } from '../types/game';

export function isSpecialPhase(fase: number): boolean {
  return fase > 0 && fase % 10 === 0;
}

export function getRankIndex(rankId: string): number {
  const idx = RANK_TIERS.findIndex((r) => r.id === rankId);
  return idx >= 0 ? idx : 0;
}

export function getRankById(rankId: string): RankTier {
  return RANK_TIERS[getRankIndex(rankId)];
}

export function getRankByPoints(points: number): RankTier {
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (points >= RANK_TIERS[i].minPontos) {
      return RANK_TIERS[i];
    }
  }
  return RANK_TIERS[0];
}

export function getNextRank(rankId: string): RankTier | null {
  const idx = getRankIndex(rankId);
  if (idx < 0 || idx >= RANK_TIERS.length - 1) return null;
  return RANK_TIERS[idx + 1];
}

export function calculateAnswerPoints(params: {
  usedHint: boolean;
  streakAfterAnswer: number;
  isSpecial: boolean;
  difficulty: 1 | 2 | 3;
  currentRank: RankTier;
}): number {
  const { usedHint, streakAfterAnswer, isSpecial, difficulty, currentRank } = params;

  let base = usedHint ? 10 : 25;

  // A partir de Escriba (tier >= 4), perguntas fáceis (dificuldade 1) dão metade dos pontos base
  if (currentRank.tier >= 4 && difficulty === 1) {
    base = Math.floor(base / 2);
  }

  let streakBonus = 0;
  if (streakAfterAnswer >= 10) {
    streakBonus = 15;
  } else if (streakAfterAnswer >= 5) {
    streakBonus = 10;
  } else if (streakAfterAnswer >= 3) {
    streakBonus = 5;
  }

  const specialBonus = isSpecial ? 25 : 0;
  return base + streakBonus + specialBonus;
}

export interface RankUpdateResult {
  progress: PlayerProgress;
  promotedTo: RankTier | null;
  demotedTo: RankTier | null;
  earnedInvictoBadge: boolean;
}

export function applyCorrectRankUpdate(
  progress: PlayerProgress,
  pointsEarned: number
): RankUpdateResult {
  const newPoints = progress.pontosPatente + pointsEarned;
  const oldRankIdx = getRankIndex(progress.patenteAtualId);
  const candidateRank = getRankByPoints(newPoints);
  const candidateIdx = getRankIndex(candidateRank.id);

  let promotedTo: RankTier | null = null;
  let earnedInvictoBadge = false;
  let patenteAtualId = progress.patenteAtualId;
  let maiorPatenteId = progress.maiorPatenteId;
  let protecaoRebaixamento = progress.protecaoRebaixamento;
  const patentesInvictasIds = [...progress.patentesInvictasIds];

  if (candidateIdx > oldRankIdx) {
    promotedTo = candidateRank;
    patenteAtualId = candidateRank.id;
    protecaoRebaixamento = 2;

    if (candidateIdx > getRankIndex(maiorPatenteId)) {
      maiorPatenteId = candidateRank.id;
    }

    if (progress.fasesSemPulo >= 10 && !patentesInvictasIds.includes(candidateRank.id)) {
      patentesInvictasIds.push(candidateRank.id);
      earnedInvictoBadge = true;
    }
  }

  return {
    progress: {
      ...progress,
      pontosPatente: newPoints,
      patenteAtualId,
      maiorPatenteId,
      protecaoRebaixamento,
      errosAbaixoCorte: 0,
      patentesInvictasIds,
    },
    promotedTo,
    demotedTo: null,
    earnedInvictoBadge,
  };
}

export function applyWrongRankUpdate(progress: PlayerProgress): RankUpdateResult {
  const newPoints = Math.max(0, progress.pontosPatente - 15);
  const currentRank = getRankById(progress.patenteAtualId);
  const currentIdx = getRankIndex(currentRank.id);

  let protecaoRebaixamento = progress.protecaoRebaixamento;
  let errosAbaixoCorte = progress.errosAbaixoCorte;
  let patenteAtualId = progress.patenteAtualId;
  let demotedTo: RankTier | null = null;

  if (protecaoRebaixamento > 0) {
    protecaoRebaixamento -= 1;
    errosAbaixoCorte = 0;
  } else if (newPoints < currentRank.minPontos && currentIdx > 0) {
    errosAbaixoCorte += 1;
    // Regra anti-ioiô: só cai após 2 erros seguidos abaixo da linha de corte
    if (errosAbaixoCorte >= 2) {
      const lowerRank = getRankByPoints(newPoints);
      patenteAtualId = lowerRank.id;
      demotedTo = lowerRank;
      errosAbaixoCorte = 0;
    }
  } else {
    errosAbaixoCorte = 0;
  }

  return {
    progress: {
      ...progress,
      pontosPatente: newPoints,
      streakAtual: 0,
      protecaoRebaixamento,
      errosAbaixoCorte,
      patenteAtualId,
    },
    promotedTo: null,
    demotedTo,
    earnedInvictoBadge: false,
  };
}
