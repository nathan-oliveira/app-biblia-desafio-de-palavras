import { Question } from '../types/game';

type PackKey = '001_150' | '151_300' | '301_600' | '601_900' | 'extra';

const packCache: Partial<Record<PackKey, Question[]>> = {};

async function loadPack(key: PackKey): Promise<Question[]> {
  if (packCache[key]) return packCache[key]!;

  let loaded: Question[];
  switch (key) {
    case '001_150':
      loaded = (await import('../data/fases_001_150.json')).default as Question[];
      break;
    case '151_300':
      loaded = (await import('../data/fases_151_300.json')).default as Question[];
      break;
    case '301_600':
      loaded = (await import('../data/fases_301_600.json')).default as Question[];
      break;
    case '601_900':
      loaded = (await import('../data/fases_601_900.json')).default as Question[];
      break;
    case 'extra':
      loaded = (await import('../data/fases_extra.json')).default as Question[];
      break;
  }

  packCache[key] = loaded;
  return loaded;
}

function getPackKeyForPhase(fase: number): PackKey {
  if (fase <= 150) return '001_150';
  if (fase <= 300) return '151_300';
  if (fase <= 600) return '301_600';
  if (fase <= 900) return '601_900';
  return 'extra';
}

export async function getQuestionForPhase(fase: number): Promise<Question | null> {
  const key = getPackKeyForPhase(fase);
  const pack = await loadPack(key);
  const exact = pack.find((q) => q.fase === fase);
  if (exact) return exact;

  // Fallback para expansões acima de 900 ou caso o pacote extra esteja vazio
  if (key === 'extra') {
    const extraPack = await loadPack('extra');
    if (extraPack.length > 0) {
      return extraPack[(fase - 901) % extraPack.length];
    }
    const basePack = await loadPack('601_900');
    return basePack.length > 0 ? basePack[(fase - 1) % basePack.length] : null;
  }

  return pack[0] ?? null;
}

function hashDateString(dateKey: string): number {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export async function getDailyChallengeQuestion(
  dateKey: string,
  recentIds: number[],
  salt = 0
): Promise<Question | null> {
  const [extraPack, pack1, pack2] = await Promise.all([
    loadPack('extra'),
    loadPack('001_150'),
    loadPack('151_300'),
  ]);

  const pool = [...extraPack, ...pack1, ...pack2];
  if (pool.length === 0) return null;

  const filtered = pool.filter((q) => !recentIds.includes(q.id));
  const candidates = filtered.length > 0 ? filtered : pool;
  const idx = (hashDateString(dateKey) + salt * 17) % candidates.length;
  return candidates[idx];
}

export async function getQuestionsByIds(ids: number[]): Promise<Question[]> {
  if (ids.length === 0) return [];
  const allPacks = await Promise.all([
    loadPack('001_150'),
    loadPack('151_300'),
    loadPack('301_600'),
    loadPack('601_900'),
    loadPack('extra'),
  ]);
  const map = new Map<number, Question>();
  for (const pack of allPacks) {
    for (const q of pack) {
      map.set(q.id, q);
    }
  }
  return ids.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
}
