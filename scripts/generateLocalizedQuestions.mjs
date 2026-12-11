import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const sourceDir = 'src/data';
const outputRoot = join(sourceDir, 'localized');
const locales = { en: 'en', es: 'es', fr: 'fr' };
const files = ['fases_001_150.json', 'fases_151_300.json', 'fases_301_600.json', 'fases_601_900.json', 'fases_extra.json'];

async function translateText(text, to) {
  if (!text || typeof text !== 'string') return text;
  for (let attempt = 0; attempt < 10; attempt++) {
    const url = new URL('https://translate.googleapis.com/translate_a/single');
    url.searchParams.set('client', 'gtx');
    url.searchParams.set('sl', 'pt');
    url.searchParams.set('tl', to);
    url.searchParams.set('dt', 't');
    url.searchParams.set('q', text);
    const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (response.ok) {
      const data = await response.json();
      return (data[0] ?? []).map((part) => part?.[0] ?? '').join('').trim() || text;
    }
    if (response.status === 429) {
      const delay = Math.min(120000, 10000 * (attempt + 1));
      console.log(`Limite temporário ${to}; aguardando ${delay / 1000}s (tentativa ${attempt + 1}/10)`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      continue;
    }
    throw new Error(`HTTP ${response.status}`);
  }
  throw new Error('HTTP 429 após retries');
}

async function translateQuestion(q, googleCode) {
  const lines = [
    `K_CATEGORY: ${q.categoria}`,
    `K_QUESTION: ${q.pergunta}`,
    ...q.alternativas.map((alternativa, index) => `K_OPTION${index + 1}: ${alternativa}`),
    `K_REFERENCE: ${q.referencia}`,
    `K_CURIOSITY: ${q.curiosidade}`,
  ];
  const translated = await translateText(lines.join('\n'), googleCode);
  const translatedLines = translated.split(/\n+/);
  const getLine = (prefix) => translatedLines.find((line) => line.toUpperCase().startsWith(prefix))?.replace(/^[^:]+:\s*/i, '').trim();
  const categoria = getLine('K_CATEGORY') || q.categoria;
  const pergunta = getLine('K_QUESTION') || q.pergunta;
  const referencia = getLine('K_REFERENCE') || q.referencia;
  const curiosidade = getLine('K_CURIOSITY') || q.curiosidade;
  const alternativas = q.alternativas.map((original, index) => getLine(`K_OPTION${index + 1}`) || original);
  return { ...q, categoria, pergunta, alternativas, referencia, curiosidade };
}

for (const [locale, googleCode] of Object.entries(locales)) {
  const localeDir = join(outputRoot, locale);
  await mkdir(localeDir, { recursive: true });

  for (const file of files) {
    const source = JSON.parse(await readFile(join(sourceDir, file), 'utf8'));
    const targetPath = join(localeDir, file);
    let existing;
    try {
      existing = JSON.parse(await readFile(targetPath, 'utf8'));
    } catch {
      existing = source;
    }
    const targetMap = new Map(existing.map((q) => [q.id, q]));

    for (let i = 0; i < source.length; i++) {
      const q = source[i];
      const current = targetMap.get(q.id);
      const alreadyLocalized = current && current.pergunta !== q.pergunta;

      if (!alreadyLocalized) {
        try {
          targetMap.set(q.id, await translateQuestion(q, googleCode));
        } catch (error) {
          console.error(`Falha ${locale} id ${q.id}:`, error?.message ?? error);
        }
      }

      if ((i + 1) % 10 === 0) {
        const partial = source.map((item) => targetMap.get(item.id) ?? item);
        await writeFile(targetPath, JSON.stringify(partial, null, 2), 'utf8');
        console.log(`${locale} ${file}: ${i + 1}/${source.length}`);
      }
      await new Promise((resolve) => setTimeout(resolve, 700));
    }

    const translated = source.map((q) => targetMap.get(q.id) ?? q);
    await writeFile(targetPath, JSON.stringify(translated, null, 2), 'utf8');
  }
}

console.log('Tradução concluída. Revisão humana bíblica ainda recomendada.');
