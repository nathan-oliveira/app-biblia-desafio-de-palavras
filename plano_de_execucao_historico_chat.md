# Histórico de Execução — Bíblia: Desafio de Palavras

> Arquivo de continuidade para retomada de sessão (entre trocas de chat ou de IA).
> Sempre ler junto com `plano_de_desenvolvimento_b_blia_desafio_de_palavras.md` e `plano_de_execucao.md`.

---

## Status Atual
* **Fase atual:** **Pipeline de Release (.aab) 100% funcional via CLI** (sem precisar abrir Android Studio!). Falta apenas inserir os IDs reais do AdMob e subir na Play Console.
* **Última atualização:** 2026-12-08

### O que foi feito
* **Fases 0 a 6:** Concluídas (`npm run build`, `npx cap sync`, `.\gradlew.bat assembleDebug` funcionando).
* **Fase 7 (Assinatura e `.aab` via CLI):**
  * Criado `.gitignore` protegendo `*.jks`, `android/keystore.properties`, `android/local.properties`, `dist/`, `node_modules/`.
  * Gerada a keystore `android/biblia-desafio-release.jks` via `keytool` (alias `biblia_desafio`).
  * Configurado `android/keystore.properties` ligado ao `signingConfigs.release` em `android/app/build.gradle`.
  * Compilado e assinado o `.aab` de teste com sucesso (`.\gradlew.bat bundleRelease` — `BUILD SUCCESSFUL in 30s`):
    * Saída: `android/app/build/outputs/bundle/release/app-release.aab`.

### O que está em andamento
* Troca dos IDs de teste do AdMob pelos IDs reais da conta Google AdMob e criação do ícone `playstore-icon-512.png`.

### Onde parou
* Todo o código, 920 fases JSON, APK de debug e `.aab` assinado estão compilando direto pelo terminal. O app está atualmente com **IDs de teste do AdMob** (`IS_PROD_ADS = false`).

### Próximo passo (para publicar na Play Store)
1. Criar o app e os 3 blocos (Banner, Intersticial, Premiado) no painel do **Google AdMob**.
2. Atualizar o **App ID real** em `android/app/src/main/AndroidManifest.xml` e preencher os 3 IDs reais + `IS_PROD_ADS = true` em `src/services/admob.ts`.
3. Rodar no terminal (sem abrir Android Studio):
   * `npm run build`
   * `npx cap sync`
   * `cd android` e `.\gradlew.bat bundleRelease`
4. Enviar `android/app/build/outputs/bundle/release/app-release.aab` na Play Console junto com o ícone `512x512`, banner `1024x500`, screenshots e declaração de **Segurança de Dados** (ID de publicidade do AdMob).

### Atualização de Polimento Visual e Tradução (2026-12-08)
* Traduzido `"Streak:"` para `"Sequência:"` em `src/components/HomeScreen.tsx`.
* Criado `src/components/BiblicalBackdrop.tsx` com **6 cenas bíblicas ilustradas** em SVG estilo cartoon suave (Rio Jordão, Sermão no Monte, Templo/Bíblia Aberta, Jardim da Criação, Mar da Galileia e Comunhão) que alternam por fase, além de suporte automático para imagens customizadas (`public/assets/scenes/scene_0.jpg` até `scene_5.jpg`) caso queira colocar ilustrações próprias depois.
* Aplicado efeito translúcido (*backdrop-filter*) nos cards e opções em `src/styles/app.css` para manter leitura nítida nos modos Claro e Escuro.
* Rodado `npm run build` + `npx cap sync` com sucesso.

### Atualização de Fluxo de Erro e Anúncios (2026-12-08)
* **Segunda Chance inteligente (`src/components/QuizScreen.tsx`):**
  * Só é oferecida quando há o que proteger (`streakAtual >= 2 || pontosPatente > 0`).
  * Texto dinâmico (sem exibir "sequência de 0 acertos"), botão curto *"Não, ver resposta certa"*, e elimina/risca a opção errada clicada ao usar a Segunda Chance.
* **Novos gatilhos de Intersticial (`src/services/admob.ts` + `src/App.tsx`):**
  * **A cada 5 fases** (`completedPhase % 5 === 0` — fases 5, 10, 15, 20...): abre anúncio Intersticial imediatamente ao concluir/avançar.
  * **A cada 3 erros acumulados** (`ERRORS_PER_INTERSTITIAL = 3`, independente da fase): dispara Intersticial (`maybeShowThirdErrorInterstitial()`).
* Rodado `npm run build` + `npx cap sync` com sucesso.

### Plano de Design Futurista Criado (2026-12-08)
* Criado `plano_design_futurista.md` com o roteiro completo de modernização visual ("Celestial Glass & Gold"):
  * **Etapas D1 a D6:** Glassmorphism + Modo Noturno Futurista / Pergaminho Cristalino, Medalhões SVG por Patente com anel de progresso (`RankEmblem.tsx`), tiles `A/B/C/D` táteis no Quiz, power-ups de dicas estilo jogo, partículas douradas no `BiblicalBackdrop.tsx` e timeline visual nos modais.
* **Próximo passo (se quiser aplicar agora):** Executar a **Etapa D1** em `src/styles/app.css`.

### Design Futurista "Celestial Glass & Gold" Aplicado (2026-12-08)
* Executadas todas as etapas **D1 a D6** de `plano_design_futurista.md`:
  * **Design System (`src/styles/app.css`):** glassmorphism, bordas luminosas em ouro, números tabulares, botões com *shimmer + glow*, game tiles `A/B/C/D` táteis, power-up dock com badges no canto e modais estilo bottom-sheet.
  * **Medalhões SVG (`src/components/RankEmblem.tsx`):** 7 ícones exclusivos por Tier + anel de progresso circular na Home.
  * **Fundos (`src/components/BiblicalBackdrop.tsx`):** feixes de luz celestial e partículas douradas flutuantes.
  * **Componentes atualizados:** `HomeScreen.tsx`, `QuizScreen.tsx`, `RanksModal.tsx` (timeline conectada), `AchievementsModal.tsx`, `DailyChallengeModal.tsx`, `ReviewErrorsModal.tsx` e `SettingsModal.tsx`.
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Pulos Extras via Anúncio Premiado (2026-12-08)
* Em `src/components/QuizScreen.tsx`, após usar o 1º pulo do bloco de 10 fases (ou quando sem saldo de moedas), o botão **Pular** passa a exibir a badge **"Anúncio"** e permanece ativo, liberando o pulo via `onRewardedAd()` (mais receita AdMob sem travar o jogador).
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Fluxo de Erro Atualizado (2026-12-08)
* Removido o botão gratuito *"Não, ver resposta certa"* em `src/components/QuizScreen.tsx`.
* Agora, ao errar qualquer pergunta, o jogador escolhe entre:
  * **Tentar Novamente (Anúncio)** (ou com `25m` se tiver saldo) — risca a alternativa errada e permite responder de novo.
  * **Pular para Próxima Fase (Anúncio)** — exige anúncio premiado para avançar sem acertar.
* Mantido o Intersticial automático a cada **5 fases** (`5, 10, 15...`) em `src/services/admob.ts`.
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Ajuste de Rótulos e Regra da 5ª Fase (2026-12-08)
* Removido o texto `"(Anúncio)"` dos botões da tela de erro em `src/components/QuizScreen.tsx` (agora exibindo **`Tentar Novamente`** e **`Pular para Próxima Fase`**).
* Nas fases múltiplas de 5 (`fase % 5 === 0`), ocultado o botão `Tentar (25m)`, deixando apenas o **`Tentar Novamente`** (anúncio) e **`Pular para Próxima Fase`** (anúncio).
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Mapa Bíblico Interativo "O Caminho" (2026-12-09)
* Criado `src/data/journeyMapData.ts` dividindo as 900+ fases em **30 cidades bíblicas** organizadas em 3 mapas:
  * **Mapa I:** Caminhos de Jesus (Fases 1–300: Belém até Jerusalém)
  * **Mapa II:** Viagens dos Apóstolos (Fases 301–600: Jope até Roma)
  * **Mapa III:** Patriarcas e Profetas (Fases 601–900+: Jardim do Éden até Babilônia)
* Criado `src/components/JourneyMapModal.tsx` com trilha pontilhada sinuosa em mapa ilustrado, contador *"X de 30 cidades"*, marcador **"CONTINUE AQUI"** na cidade atual e integração na `HomeScreen.tsx` + `App.tsx`.
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### 50/50 Exclusivo via Anúncio Premiado (2026-12-09)
* Em `src/components/QuizScreen.tsx`, a dica **50/50** agora sempre exibe a badge **"Anúncio"** e exige `onRewardedAd()` (sem gastar moedas/inventário).
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Plano de Refinamento UI/UX Criado (2026-12-09)
* Criado `plano_refinamento_ui.md` (Etapas R1 a R4) para corrigir:
  * Contraste de textos secundários no Modo Claro;
  * Excesso de caixas/bordas na Home (métricas limpas e CTA em destaque);
  * Enquadramento vertical da tela de Quiz (dock ancorado na base, sem espaço vazio);
  * `"CONTINUAR AQUI"` em português no mapa e badges integrados dentro dos botões de ajuda (sem selos flutuantes soltos nem texto `"Anúncio"` gritando, mantendo os anúncios ativos);
  * Padronização de sombras e bordas.

### Refinamento UI/UX Aplicado (2026-12-09)
* Executadas todas as etapas **R1 a R4** de `plano_refinamento_ui.md`:
  * **Contraste e Elevação (`src/styles/app.css` + `BiblicalBackdrop.tsx`):** escurecido `--text-muted` no Modo Claro (`#4a3828`), padronizadas sombras suaves sem bordas duplas e ajustado o véu de fundo.
  * **HomeScreen (`src/components/HomeScreen.tsx`):** substituídas as 3 pílulas com borda pela barra `.metrics-strip` com divisores sutis; dado destaque claro ao CTA principal *Jogar Fase X*.
  * **Mapa (`src/components/JourneyMapModal.tsx`):** padronizado **`CONTINUAR AQUI`** em português.
  * **QuizScreen (`src/components/QuizScreen.tsx`):** dock de ajudas ancorado na base (`.quiz-footer-dock`) e selos flutuantes `"Anúncio"` substituídos por sub-rótulos integrados dentro dos botões (`🎬 Vídeo` / `20m` / `x1`), mantendo os mesmos gatilhos de anúncio premiado.
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Mascote Animado e HUD Estilo Jogo (2026-12-09)
* Criado `src/components/LionMascot.tsx`: mascote **Leãozinho de Judá** (cartoon SVG animado com coroa, flutuação contínua e 3 expressões: `idle`, `happy` no acerto, `sad` no erro) dentro de um anel circular de progresso/tempo.
* Atualizado `src/components/QuizScreen.tsx` e `src/styles/app.css`:
  * **10 bolinhas de progresso** no topo (pílula alongada na etapa atual).
  * **Card da pergunta com faixa dourada** (`Fase X • Categoria` + chip `Fácil`/`Médio`/`Difícil`).
* Adicionado o mascote no marcador **`CONTINUAR AQUI`** do `src/components/JourneyMapModal.tsx`.
* Validado com `npm run build` + `npx cap sync` (`0` erros).

### Plano de Refinamento do Mapa Criado (2026-12-09)
* Criado `plano_mapa_ilustrado.md` (**Etapas M1 a M4**) para alinhar perfeitamente os pinos às construções/cenários do mapa:
  * Proporção fixa (`aspect-ratio`) + coordenadas em porcentagem `(x%, y%)` para nunca desalinhar em telas diferentes;
  * Marcos arquitetônicos por cidade (`temple`, `island`, `walled_city`, `colosseum`, `village`, `mountain`/`river`);
  * Suporte pronto para `public/assets/maps/mapa_1.jpg` .. `mapa_3.jpg`;
  * Auto-scroll para a cidade atual, botão flutuante no canto e preview ao clicar nas cidades.

### Plano Geral de UI v2 Criado (2026-12-09)
* Criado `plano_ui_geral_v2.md` (**Etapas U1 a U5**) cobrindo:
  * **U1:** Remoção de todos os textos `"(Anúncio)"` restantes (`AchievementsModal`, `DailyChallengeModal`, `QuizScreen`), mantendo os anúncios ativos;
  * **U2:** Fontes locais embutidas offline (`Plus Jakarta Sans` + `Lora`/`Merriweather`);
  * **U3:** Ícones customizados duotone/metálicos (`GameIcons.tsx`);
  * **U4:** Fundos com mais profundidade (`BiblicalBackdrop.tsx`) + integração com `plano_mapa_ilustrado.md`;
  * **U5:** Micro-animações de transição entre perguntas e polimento final.

### UI v2, Mapa Alinhado e Plano de Imagens Executados (2026-12-09)
* **Executado `plano_ui_geral_v2.md` (U1–U5):**
  * Removidos todos os `"(Anúncio)"` restantes em `AchievementsModal.tsx`, `DailyChallengeModal.tsx` e `QuizScreen.tsx` (mantendo os anúncios ativos).
  * Instaladas fontes locais offline `@fontsource/plus-jakarta-sans` e `@fontsource/lora` em `src/main.tsx` + `src/styles/app.css`.
  * Criado `src/components/GameIcons.tsx` (`CoinIcon`, `StreakFlameIcon`, `ChestIcon`) e aplicada animação `questionEnter`.
* **Executado `plano_mapa_ilustrado.md` (M1–M4):**
  * Atualizado `src/data/journeyMapData.ts` com `landmarkType` e coordenadas em `%` (`xPct`, `yPct`).
  * Criado `src/components/MapLandmark.tsx` desenhando construções/ilhas alinhadas abaixo de cada pino.
  * Atualizado `src/components/JourneyMapModal.tsx` com `aspect-ratio: 400 / 900`, suporte a `public/assets/maps/mapa_1..3.jpg`, auto-scroll para a cidade atual, preview ao clicar nas cidades e botão flutuante rápido.
* **Criado `plano_imagens_assets.md`** listando todas as imagens futuras (`playstore-icon-512.png`, `playstore-banner-1024x500.png`, `mascot.png`, `scenes/scene_0..5.jpg`, `maps/mapa_1..3.jpg`) com dimensões e prompts.
* Validado com `npm run build` + `npx cap sync` (`0` erros).
