# Plano de Som ao Acertar Respostas (**Bíblia: Desafio de Palavras**)

## 1. Objetivo
Reproduzir um efeito sonoro curto, suave e agradável sempre que o jogador acertar uma pergunta — reforçando a sensação de recompensa sem se tornar alto, estridente ou irritante ao longo de dezenas de fases seguidas.

---

## 2. Abordagem Técnica (Web Audio API Offline)
- Usar a **Web Audio API** nativa do navegador/WebView (`AudioContext`), seguindo o mesmo padrão leve de `src/utils/haptics.ts`.
- **Vantagens:**
  - Funciona **100% offline** e sem adicionar arquivos `.mp3`/`.ogg` ao bundle.
  - Latência zero (toca instantaneamente no toque da alternativa).
  - Funciona tanto no navegador quanto no app Android via Capacitor.

---

## 3. Desenho do Som (Suave e Não Irritante)
- **Timbre:** onda **`sine`** (senoidal pura — som limpo de sino/harpa suave), evitando ondas ásperas (`square` ou `sawtooth`).
- **Notas (acorde curto ascendente):**
  - **Acerto normal:** 2 notas rápidas e leves — `Dó5 (523.25 Hz)` seguida de `Mi5 (659.25 Hz)` (com intervalo de `70 ms`).
  - **Acerto em Fase Especial 2x / Subida de Patente (opcional):** acrescentar uma 3ª nota suave `Sol5 (783.99 Hz)` para celebrar sem exagero.
- **Volume e Envelope (ADSR):**
  - Ganho máximo baixo e confortável: **`0.12`** (nunca estoura em fone de ouvido).
  - Ataque suave de **`15 ms`** (evita estalo/clique no alto-falante).
  - Decaimento exponencial curto de **`~200 ms`** até silêncio total.
- **Reuso de contexto:** manter uma única instância de `AudioContext` em módulo, criada sob demanda no gesto do usuário (respeitando políticas de áudio do Android/Chrome) e com `try/catch` silencioso caso o dispositivo não suporte.

---

## 4. Controle nas Configurações do Jogador
1. **`src/types/game.ts`:** adicionar `somAtivo: boolean` em `PlayerSettings`.
2. **`src/data/gameConfig.ts`:** definir `somAtivo: true` em `INITIAL_PROGRESS.configuracoes`.
3. **`src/utils/storage.ts`:** garantir compatibilidade com saves antigos em `mergeProgress` (`somAtivo ?? true`).
4. **`src/components/SettingsModal.tsx`:** adicionar o botão/toggle **Efeitos Sonoros** (com ícone de alto-falante `Volume2` / `VolumeX`), logo abaixo de **Vibração**, para o jogador ativar ou silenciar quando quiser.

---

## 5. Pontos de Disparo
Chamar `playSuccessChime(enabled)` nos 3 locais onde o jogador acerta uma pergunta:
1. **`src/components/QuizScreen.tsx`** (`handleSelectOption`, quando `isCorrect === true`).
2. **`src/components/DailyChallengeModal.tsx`** (`handleSelect`, quando `isRight === true`).
3. **`src/components/ReviewErrorsModal.tsx`** (`handleAnswer`, quando `isRight === true`).

---

## 6. Arquivos Envolvidos
| Ação | Arquivo | Descrição |
| :--- | :--- | :--- |
| Criar | `src/utils/sound.ts` | Função `playSuccessChime(enabled, celebratory?)` via Web Audio API |
| Editar | `src/types/game.ts` | Campo `somAtivo: boolean` em `PlayerSettings` |
| Editar | `src/data/gameConfig.ts` | Valor padrão `somAtivo: true` |
| Editar | `src/utils/storage.ts` | Fallback seguro para saves existentes |
| Editar | `src/components/SettingsModal.tsx` | Controle visual para ligar/desligar som |
| Editar | `src/components/QuizScreen.tsx` | Tocar som ao acertar na fase |
| Editar | `src/components/DailyChallengeModal.tsx` | Tocar som ao acertar no Desafio Diário |
| Editar | `src/components/ReviewErrorsModal.tsx` | Tocar som ao acertar na Revisão de Erros |

---

## 7. Validação
1. Rodar `npm run build` (`tsc -b && vite build`) sem erros.
2. Testar 10 acertos seguidos para confirmar que o timbre e o volume (`0.12`) são agradáveis e não cansam.
3. Desativar **Efeitos Sonoros** em Configurações e confirmar que nenhum som é emitido.
