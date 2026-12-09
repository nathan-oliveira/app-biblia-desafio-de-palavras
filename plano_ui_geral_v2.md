# Plano Geral de UI/UX v2 — **Bíblia: Desafio de Palavras**

## Objetivo
Elevar o visual geral do aplicativo (tipografia, ícones, fundos, textos dos botões e acabamento das telas) para o nível de um jogo comercial polido da Play Store, **mantendo 100% do funcionamento offline** e **todos os anúncios ativos** (apenas removendo o texto `"(Anúncio)"` que deixa a interface com cara amadora).

---

## Etapa U1 — Limpeza de Textos `"(Anúncio)"` em Todo o App
Remover o sufixo `"(Anúncio)"` de todos os botões, mantendo o ícone discreto de vídeo (`<Film />` / `<PlayCircle />`) e o mesmo disparo de `showRewardedAd()`:
* `src/components/AchievementsModal.tsx`: `"Resgatar +X Moedas em Dobro (Anúncio)"` → **`"Resgatar em Dobro (+X)"`** (com ícone de vídeo).
* `src/components/DailyChallengeModal.tsx`:
  * `"Jogar Rodada Extra (Anúncio)"` → **`"Jogar Rodada Extra"`**
  * `"Dobrar +40 Moedas (Anúncio)"` → **`"Dobrar Recompensa (+40)"`**
* `src/components/QuizScreen.tsx`:
  * `"Abrir Baú em Dobro (Anúncio)"` → **`"Abrir Baú em Dobro"`**
  * `"Bônus de Honra: +25 pts de Patente (Anúncio)"` → **`"Bônus de Honra (+25 pts)"`**

---

## Etapa U2 — Tipografia de Jogo + Editorial (100% Offline)
Substituir a fonte genérica do sistema por uma dupla tipográfica embutida localmente no bundle (via `@fontsource` no `npm`, sem depender de Google Fonts online):
* **HUD, Botões e Alternativas:** `Plus Jakarta Sans` (ou `Outfit`) — moderna, geométrica, super legível em telas pequenas e com `tabular-nums` para moedas/pontos/cronômetro.
* **Perguntas Bíblicas e Títulos Especiais:** `Merriweather` (ou `Lora`) — traz peso, elegância editorial e leitura confortável para frases bíblicas e versículos, mantendo compatibilidade total com os 3 tamanhos de fonte (`Normal`, `Grande`, `Extra`).

---

## Etapa U3 — Ícones Customizados de Jogo (`src/components/GameIcons.tsx`)
Trocar os ícones finos genéricos nos pontos principais por **ícones SVG duotone/preenchidos com acabamento metálico**:
* **Moeda de Sabedoria (`CoinIcon`):** moeda dourada 3D com relevo e brilho sutil.
* **Chama de Sequência (`StreakFlameIcon`):** chama em gradiente laranja/ouro.
* **Baú de Sabedoria (`ChestIcon`):** baú dourado estilizado para o prêmio de 25 fases.
* **Ícone de Vídeo/Recompensa (`VideoRewardIcon`):** claquete/play dourado discreto para os botões premiados.

---

## Etapa U4 — Fundos Cinematográficos e Mascote
* **Fundos (`src/components/BiblicalBackdrop.tsx`):**
  * Enriquecer as 6 cenas vetoriais com mais profundidade (montanhas em 3 planos, reflexos na água, nuvens suaves e iluminação direcional), mantendo suporte automático para artes externas em `public/assets/scenes/scene_0.jpg` .. `scene_5.jpg`.
* **Mapa (`plano_mapa_ilustrado.md`):**
  * Alinhar cada pino ao seu marco arquitetônico (`aspect-ratio` fixo + `public/assets/maps/mapa_1.jpg` .. `mapa_3.jpg`).
* **Mascote (`LionMascot.tsx`):**
  * Suporte pronto para `public/assets/mascot.png` caso queira colocar uma imagem 3D externa depois, mantendo o SVG sombreado como fallback offline.

---

## Etapa U5 — Micro-Animações e Acabamento de Telas
* **Transição de Pergunta (`QuizScreen.tsx`):** animação suave `questionEnter` ao avançar de fase e brilho discreto no card de acerto.
* **Toast / Feedback Inline (`SettingsModal.tsx`):** feedback visual suave ao copiar código Base64.
* **Padronização de Espaçamento:** revisar alinhamento do cabeçalho, botões de ação e modais em `360×800` e `412×915` (Modo Noturno padrão + Modo Pergaminho).

---

## Ordem de Execução
1. **U1:** Remover todos os `"(Anúncio)"` dos botões (`AchievementsModal`, `DailyChallengeModal`, `QuizScreen`).
2. **U2:** Instalar fontes locais (`@fontsource/plus-jakarta-sans` e `@fontsource/lora` ou similar) e aplicar em `app.css`.
3. **U3:** Criar `src/components/GameIcons.tsx` e substituir os ícones principais na Home e Quiz.
4. **U4:** Refinar profundidade dos fundos em `BiblicalBackdrop.tsx` (e executar `plano_mapa_ilustrado.md`).
5. **U5:** Adicionar micro-animações (`questionEnter`), testar `npm run build` + `npx cap sync` e atualizar `plano_de_execucao_historico_chat.md`.
