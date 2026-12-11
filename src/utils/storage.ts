import { INITIAL_PROGRESS } from '../data/gameConfig';
import { PlayerProgress } from '../types/game';
import { normalizeLocale, getSystemLocale } from '../i18n';

const STORAGE_KEY = 'biblia_desafio_save_v1';
const BACKUP_KEY = 'biblia_desafio_save_v1_bak';

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function mergeProgress(parsed: Partial<PlayerProgress>): PlayerProgress {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  const merged: PlayerProgress = {
    ...INITIAL_PROGRESS,
    ...parsed,
    dicasDisponiveis: {
      ...INITIAL_PROGRESS.dicasDisponiveis,
      ...(parsed.dicasDisponiveis || {}),
    },
    blocoAtual: {
      ...INITIAL_PROGRESS.blocoAtual,
      ...(parsed.blocoAtual || {}),
    },
    desafioDiario: {
      ...INITIAL_PROGRESS.desafioDiario,
      ...(parsed.desafioDiario || {}),
    },
    presenteDiario: {
      ...INITIAL_PROGRESS.presenteDiario,
      ...(parsed.presenteDiario || {}),
    },
    estatisticas: {
      ...INITIAL_PROGRESS.estatisticas,
      ...(parsed.estatisticas || {}),
    },
    configuracoes: {
      ...INITIAL_PROGRESS.configuracoes,
      ...(parsed.configuracoes || {}),
      somAtivo:
        typeof parsed.configuracoes?.somAtivo === 'boolean'
          ? parsed.configuracoes.somAtivo
          : true,
      idioma:
        normalizeLocale(parsed.configuracoes?.idioma) ??
        getSystemLocale() ??
        'pt-BR',
      idiomaSelecionado:
        typeof parsed.configuracoes?.idiomaSelecionado === 'boolean'
          ? parsed.configuracoes.idiomaSelecionado
          : normalizeLocale(parsed.configuracoes?.idioma) !== null,
    },
    patentesInvictasIds: Array.isArray(parsed.patentesInvictasIds)
      ? parsed.patentesInvictasIds
      : [],
    errosRecentesIds: Array.isArray(parsed.errosRecentesIds)
      ? parsed.errosRecentesIds
      : [],
    historicoRecenteIds: Array.isArray(parsed.historicoRecenteIds)
      ? parsed.historicoRecenteIds
      : [],
    conquistasDesbloqueadas: Array.isArray(parsed.conquistasDesbloqueadas)
      ? parsed.conquistasDesbloqueadas
      : [],
    tutorialConcluido:
      typeof parsed.tutorialConcluido === 'boolean'
        ? parsed.tutorialConcluido
        : (parsed.faseAtual ?? 1) > 1 || (parsed.estatisticas?.totalRespondidas ?? 0) > 0,
    tutorialQuizConcluido:
      typeof parsed.tutorialQuizConcluido === 'boolean'
        ? parsed.tutorialQuizConcluido
        : (parsed.faseAtual ?? 1) > 1 || (parsed.estatisticas?.totalRespondidas ?? 0) > 0,
    tentativasSegundaChance:
      typeof parsed.tentativasSegundaChance === 'number' ? parsed.tentativasSegundaChance : 0,
    tutoriaisMenus: {
      ...INITIAL_PROGRESS.tutoriaisMenus,
      ...(parsed.tutoriaisMenus || {}),
    },
  };

  // Reset diário do Desafio Diário preservando dias seguidos se jogou ontem
  if (merged.desafioDiario.ultimaData !== today) {
    const keptStreak =
      merged.desafioDiario.ultimaData === yesterday &&
      merged.desafioDiario.concluidoHoje;
    merged.desafioDiario = {
      ultimaData: today,
      diasSeguidos: keptStreak ? merged.desafioDiario.diasSeguidos : 0,
      concluidoHoje: false,
      rodadaExtraUsadaHoje: false,
    };
  }

  // Reset diário do Presente na Home
  if (merged.presenteDiario.ultimaData !== today) {
    merged.presenteDiario = {
      ultimaData: today,
      usosHoje: 0,
    };
  }

  return merged;
}

function tryParseProgress(raw: string | null): Partial<PlayerProgress> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Partial<PlayerProgress>;
  } catch {
    return null;
  }
}

export function loadProgress(): PlayerProgress {
  const primary = tryParseProgress(localStorage.getItem(STORAGE_KEY));
  if (primary) {
    return mergeProgress(primary);
  }

  // Fallback automático da chave de backup caso a principal tenha corrompido
  const backup = tryParseProgress(localStorage.getItem(BACKUP_KEY));
  if (backup) {
    const restored = mergeProgress(backup);
    saveProgress(restored);
    return restored;
  }

  return mergeProgress({});
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    const serialized = JSON.stringify(progress);
    // Valida antes de gravar e atualiza backup + chave principal
    JSON.parse(serialized);
    localStorage.setItem(BACKUP_KEY, serialized);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignora erro de cota cheia no WebView
  }
}

export function exportProgressBase64(progress: PlayerProgress): string {
  const json = JSON.stringify(progress);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function importProgressBase64(code: string): PlayerProgress | null {
  try {
    const clean = code.trim();
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = tryParseProgress(json);
    if (!parsed) return null;
    const merged = mergeProgress(parsed);
    saveProgress(merged);
    return merged;
  } catch {
    return null;
  }
}

export function resetProgress(): PlayerProgress {
  const fresh = mergeProgress({});
  saveProgress(fresh);
  return fresh;
}
