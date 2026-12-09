# Plano de Design Futurista — **Bíblia: Desafio de Palavras**

## Objetivo
Transformar a interface atual (funcional, porém simples) em um visual **premium, moderno e futurista ("Celestial Glass & Gold")** com cara de jogo publicado na Play Store — mantendo **100% da legibilidade** para o público 40+/60+ e **zero impacto de performance** no WebView offline.

---

## 1. Direção de Arte e Paleta ("Celestial Glass & Gold")

### 1.1. Modo Noturno Futurista (Recomendado como destaque visual)
* **Fundo Base:** Gradiente profundo espacial/celestial (`#090b14` → `#141026` → `#1b1429`) com aurora difusa em dourado e índigo.
* **Superfícies (Glassmorphism):** `rgba(24, 22, 38, 0.76)` com `backdrop-filter: blur(14px)` e bordas luminosas sutis (`1px solid rgba(240, 185, 73, 0.24)`).
* **Acentos:** Ouro celestial (`#f5c451` / `#d49b38`), ciano sutil para indicadores de progresso (`#38bdf8`), esmeralda neon para acertos (`#22c55e`) e rubi suave para erros (`#ef4444`).

### 1.2. Modo Claro Modernizado (Pergaminho Cristalino)
* Manter a opção clara para leitura diurna, mas trocando o bege chapado por **marfim translúcido** (`rgba(255, 253, 248, 0.84)`), bordas em **ouro escovado** e sombras multicamadas suaves.

### 1.3. Tipografia e Números
* **Números tabulares (`font-variant-numeric: tabular-nums`)** em moedas, pontos de patente, cronômetro e fase (evita o texto "tremer" quando o cronômetro desce).
* Hierarquia clara: etiquetas superiores em caixa alta discreta (`letter-spacing: 0.08em`), perguntas em peso semibold (`600`) com entrelinha confortável (`1.45`).

---

## 2. Melhorias por Tela e Componente

### 2.1. Tela Inicial (`HomeScreen.tsx`) — Estilo "Lobby de Jogo"
1. **HUD Superior Compacto:**
   * Barra limpa no topo com saldo de **Moedas de Sabedoria** em pílula metálica dourada, **Sequência** com ícone de chama brilhante e botão de **Configurações** em círculo translúcido.
2. **Hero Card da Patente com Anel de Progresso Circular (SVG):**
   * Substituir a barra reta simples por um **Medalhão SVG exclusivo por Tier** (Pergaminho, Livro, Cajado, Pena, Menorá, Escudo/Louros, Coroa Dourada) cercado por um **anel de progresso luminoso** indicando exatamente quanto falta para a próxima patente.
   * Exibir badge **"Invicto"** com brilho metálico quando conquistado.
3. **Botão Principal "Jogar Fase X" com Efeito Shimmer + Glow:**
   * Botão grande, tátil, com gradiente dourado/âmbar, reflexo diagonal animado (*shimmer*) e sombra colorida.
   * Indicar visualmente quando a fase atual é **Fase Especial (2x)** com borda cintilante.
4. **Cards Secundários (Desafio Diário + Presente + Navegação Inferior):**
   * **Dock Inferior Fixo** (estilo app nativo) para *Patentes*, *Conquistas* e *Revisão* com badges numéricos no canto do ícone.

### 2.2. Tela do Quiz (`QuizScreen.tsx`) — Imersiva e Tátil
1. **Cabeçalho Minimalista de Jogo:**
   * Botão voltar discreto + **Barra de Progresso do Bloco (1 a 10 / 25)** + indicador de fase e patente sem poluir a tela.
2. **Cronômetro Futurista nas Fases Especiais:**
   * Barra ou pílula com preenchimento animado em tempo real que muda de dourado para âmbar/pulso suave nos últimos 5 segundos.
3. **Card da Pergunta Flutuante:**
   * Borda superior com linha de luz dourada (`linear-gradient` de destaque), chip de categoria com ícone e referência revelada com animação suave.
4. **Alternativas Estilo "Game Tiles" (A, B, C, D):**
   * Cada opção ganha um **badge circular/hexagonal (`A`, `B`, `C`, `D`)** à esquerda, relevo tátil inferior (efeito botão 3D sutil ao pressionar) e feedback imediato com brilho esmeralda no acerto ou pulso rubi no erro.
5. **Dock de Dicas Estilo Power-Ups (igual `cozinha-maluca`):**
   * 3 botões circulares/arredondados compactos (*50/50*, *Referência*, *Pular*) com o custo ou quantidade (`x3`) em uma **etiqueta flutuante no canto superior direito** do ícone.

### 2.3. Modais Estilo "Bottom-Sheet / Glass Dialog"
* Animação de entrada (`slideUp + fadeIn`), cantos superiores mais arredondados (`24px`), e:
  * **Patentes (`RanksModal.tsx`):** Linha do tempo vertical conectada (nós luminosos ligando Ouvinte I até Guardião da Palavra III) com ícones SVG por Tier.
  * **Conquistas (`AchievementsModal.tsx`):** Cards estilo troféu com borda dourada nas desbloqueadas e brilho suave no botão de resgate `2x`.

---

## 3. Fundos Bíblicos Atmosféricos (`BiblicalBackdrop.tsx`)
* Aprimorar as 6 cenas ilustradas com:
  * **Feixes de luz celestial (raios volumétricos)** e camadas de profundidade (primeiro plano, plano médio, céu).
  * **Partículas douradas sutis** subindo lentamente em CSS puro (leve, 60fps no WebView).
  * Manter a compatibilidade automática com artes `.jpg` em `public/assets/scenes/scene_0.jpg` .. `scene_5.jpg` para quando quiser adicionar ilustrações cartoon de alta definição.

---

## 4. Ordem de Execução Sugerida
1. **Etapa D1 — Design System (`src/styles/app.css`):** Atualizar tokens de cores, glassmorphism, botões 3D/shimmer, animações e *game tiles* `A/B/C/D`.
2. **Etapa D2 — Medalhões de Patente (`src/components/RankEmblem.tsx`):** Criar os 7 emblemas SVG vetoriais (Pergaminho até Coroa) + anel circular de progresso.
3. **Etapa D3 — Cenários e Partículas (`src/components/BiblicalBackdrop.tsx`):** Adicionar raios de luz volumétricos e partículas douradas leves.
4. **Etapa D4 — Refatorar `HomeScreen.tsx` e `QuizScreen.tsx`:** Aplicar o novo HUD, Hero Card com anel, tiles `A/B/C/D` e power-ups de dicas.
5. **Etapa D5 — Refatorar Modais (`RanksModal`, `AchievementsModal`, `DailyChallengeModal`, `ReviewErrorsModal`, `SettingsModal`):** Aplicar animações de entrada, timeline de patentes e acabamento visual.
6. **Etapa D6 — Build e Sync (`npm run build` + `npx cap sync`):** Validar responsividade em `360×800`, Modo Claro/Escuro e 3 tamanhos de fonte.
