import { AppLocale } from '../i18n';
import { Question } from '../types/game';

type PackKey = '001_150' | '151_300' | '301_600' | '601_900' | 'extra';

const packCache: Partial<Record<string, Question[]>> = {};

async function loadPack(key: PackKey, locale: AppLocale = 'pt-BR'): Promise<Question[]> {
  const cacheKey = `${locale}:${key}`;
  if (packCache[cacheKey]) return packCache[cacheKey]!;

  let loaded: Question[];
  if (locale === 'pt-BR') {
    switch (key) {
      case '001_150': loaded = (await import('../data/fases_001_150.json')).default as Question[]; break;
      case '151_300': loaded = (await import('../data/fases_151_300.json')).default as Question[]; break;
      case '301_600': loaded = (await import('../data/fases_301_600.json')).default as Question[]; break;
      case '601_900': loaded = (await import('../data/fases_601_900.json')).default as Question[]; break;
      case 'extra': loaded = (await import('../data/fases_extra.json')).default as Question[]; break;
    }
  } else {
    try {
      switch (locale) {
        case 'en':
          switch (key) {
            case '001_150': loaded = (await import('../data/localized/en/fases_001_150.json')).default as Question[]; break;
            case '151_300': loaded = (await import('../data/localized/en/fases_151_300.json')).default as Question[]; break;
            case '301_600': loaded = (await import('../data/localized/en/fases_301_600.json')).default as Question[]; break;
            case '601_900': loaded = (await import('../data/localized/en/fases_601_900.json')).default as Question[]; break;
            case 'extra': loaded = (await import('../data/localized/en/fases_extra.json')).default as Question[]; break;
          }
          break;
        case 'es':
          switch (key) {
            case '001_150': loaded = (await import('../data/localized/es/fases_001_150.json')).default as Question[]; break;
            case '151_300': loaded = (await import('../data/localized/es/fases_151_300.json')).default as Question[]; break;
            case '301_600': loaded = (await import('../data/localized/es/fases_301_600.json')).default as Question[]; break;
            case '601_900': loaded = (await import('../data/localized/es/fases_601_900.json')).default as Question[]; break;
            case 'extra': loaded = (await import('../data/localized/es/fases_extra.json')).default as Question[]; break;
          }
          break;
        case 'fr':
          switch (key) {
            case '001_150': loaded = (await import('../data/localized/fr/fases_001_150.json')).default as Question[]; break;
            case '151_300': loaded = (await import('../data/localized/fr/fases_151_300.json')).default as Question[]; break;
            case '301_600': loaded = (await import('../data/localized/fr/fases_301_600.json')).default as Question[]; break;
            case '601_900': loaded = (await import('../data/localized/fr/fases_601_900.json')).default as Question[]; break;
            case 'extra': loaded = (await import('../data/localized/fr/fases_extra.json')).default as Question[]; break;
          }
          break;
      }
    } catch {
      loaded = await loadPack(key, 'pt-BR');
    }
  }

  packCache[cacheKey] = loaded;
  return loaded;
}

function getPackKeyForPhase(fase: number): PackKey {
  if (fase <= 150) return '001_150';
  if (fase <= 300) return '151_300';
  if (fase <= 600) return '301_600';
  if (fase <= 900) return '601_900';
  return 'extra';
}

export async function getQuestionForPhase(fase: number, locale: AppLocale = 'pt-BR'): Promise<Question | null> {
  const key = getPackKeyForPhase(fase);
  const pack = await loadPack(key, locale);
  const exact = pack.find((q) => q.fase === fase);
  if (exact) return exact;
  if (key === 'extra') {
    const extraPack = await loadPack('extra', locale);
    if (extraPack.length > 0) return extraPack[(fase - 901) % extraPack.length];
    const basePack = await loadPack('601_900', locale);
    return basePack.length > 0 ? basePack[(fase - 1) % basePack.length] : null;
  }
  return pack[0] ?? null;
}

function hashDateString(dateKey: string): number {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  return hash;
}

export async function getDailyChallengeQuestion(dateKey: string, recentIds: number[], salt = 0, locale: AppLocale = 'pt-BR'): Promise<Question | null> {
  const [extraPack, pack1, pack2] = await Promise.all([
    loadPack('extra', locale), loadPack('001_150', locale), loadPack('151_300', locale),
  ]);
  const pool = [...extraPack, ...pack1, ...pack2];
  if (pool.length === 0) return null;
  const filtered = pool.filter((q) => !recentIds.includes(q.id));
  const candidates = filtered.length > 0 ? filtered : pool;
  return candidates[(hashDateString(dateKey) + salt * 17) % candidates.length];
}

export async function getQuestionsByIds(ids: number[], locale: AppLocale = 'pt-BR'): Promise<Question[]> {
  if (ids.length === 0) return [];
  const allPacks = await Promise.all([
    loadPack('001_150', locale), loadPack('151_300', locale), loadPack('301_600', locale),
    loadPack('601_900', locale), loadPack('extra', locale),
  ]);
  const map = new Map<number, Question>();
  for (const pack of allPacks) for (const q of pack) map.set(q.id, q);
  return ids.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
}
