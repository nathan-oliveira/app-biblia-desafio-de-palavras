# Plano de Execução — **Bíblia: Desafio de Palavras** (Do Zero à Play Store)

Este documento descreve o passo a passo prático de execução para construir, validar, empacotar e publicar o aplicativo **Bíblia: Desafio de Palavras**, utilizando a stack validada no `cozinha-maluca` (**React 19 + TypeScript 5.7 + Vite 6 + Lucide React + Capacitor 7 + AdMob**).

> **Regra Obrigatória de Continuidade (`plano_de_execucao_historico_chat.md`):**
> Durante toda a execução, ao concluir cada tarefa/fase (ou antes de encerrar uma sessão), **atualizar sempre o arquivo `plano_de_execucao_historico_chat.md`** registrando:
> 1. **O que foi feito** (arquivos criados/alterados, comandos executados e resultados);
> 2. **O que está em andamento**;
> 3. **Onde parou** (arquivo/etapa exata);
> 4. **Próximo passo** (o que deve ser feito imediatamente na retomada).
>
> Isso garante que, caso acabem os tokens ou outra IA assuma o projeto, ela consiga retomar exatamente do ponto em que parou sem retrabalho.

---

## Fase 0 — Preparação e Setup Inicial do Projeto
**Objetivo:** Ter o esqueleto Web + Capacitor compilando limpo antes de escrever lógica de jogo.

1. **Criar arquivos base de configuração** na raiz `biblia-desafio-de-palavras-da-biblia/`:
   * `package.json` (dependências: `react`, `react-dom`, `lucide-react`, `@capacitor/core`, `@capacitor/android`, `@capacitor/cli`, `@capacitor-community/admob`; devDependencies: `typescript`, `vite`, `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`).
   * `tsconfig.json` e `tsconfig.node.json` (com `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`).
   * `vite.config.ts` com `base: './'` (obrigatório para o WebView offline).
   * `capacitor.config.ts` com `appId`, `appName`, `webDir: 'dist'`, `server: { androidScheme: 'https' }` e `android: { allowMixedContent: false }`.
   * `index.html` com viewport mobile (`user-scalable=no` / `viewport-fit=cover`) e título do app.
2. **Instalar pacotes e testar build inicial:**
   * `npm install`
   * `npm run build` (confirmar que `dist/` é gerado sem erros de TypeScript).

**Critério de conclusão:** `npm run dev` abre a tela inicial em branco/placeholder e `npm run build` passa com código `0`.

---

## Fase 1 — Tipagem, Configurações e Motor de Persistência
**Objetivo:** Garantir que todo o estado do jogador e regras de negócio tenham tipagem forte e save indestrutível.

1. **Criar `src/types/game.ts`:**
   * Tipos: `QuestionType` (`"quiz" | "complete_versiculo" | "quem_disse"`), `Question` (`id`, `fase`, `tipo`, `categoria`, `dificuldade`, `pergunta`, `alternativas`, `correta`, `referencia`, `curiosidade`), `RankTier`, `Achievement`, `ThemeMode` (`"claro" | "escuro"`), `FontScale` (`"normal" | "grande" | "extra-grande"`), `PlayerProgress` (incluindo `maiorFaseAlcancada`, `maiorPatenteId`, `protecaoRebaixamento`, `errosAbaixoCorte`, `fasesSemPulo`, `patentesInvictasIds`, `blocoAtual`, `desafioDiario`, `presenteDiario`, `errosRecentesIds`, `historicoRecenteIds`, `estatisticas` com `acertosNovoTestamento`, e `configuracoes` com `traducaoBase: "NVI / Almeida"`).
2. **Criar `src/data/gameConfig.ts`:**
   * Tabela completa das **21 Patentes** (7 tiers × I, II, III com faixas exatas: `Ouvinte` `0–499`, `Aprendiz da Palavra` `500–1.499`, `Peregrino` `1.500–2.999`, `Escriba` `3.000–4.999`, `Conselheiro` `5.000–7.499`, `Mestre das Escrituras` `7.500–10.999`, `Guardião da Palavra` `11.000+`, e ícones/identidade visual de cada tier).
   * Constantes de economia (`MAX_MOEDAS = 5000`, recompensa por fase: `+10 moedas` normal / `+30 moedas` especial; custos: `50/50 = 30`, `Referência = 20`, `Pular = 50` / `100` em Fase Especial, `Segunda Chance = 25`; `Baú de Sabedoria = +80 moedas + 1 dica 50/50`).
   * Lista das **5 Conquistas / Medalhas** (*Primeiro Passo*, *Imbatível*, *Conhecedor dos Evangelhos*, *Veterano*, *Lenda Bíblica*).
   * `INITIAL_PROGRESS` com todos os valores padrão (`moedasSabedoria: 100`, `dicasDisponiveis: { eliminarDuas: 3, verReferencia: 2, pularFase: 1 }`).
3. **Criar `src/utils/storage.ts`:**
   * `loadProgress()`: lê `biblia_desafio_save_v1`; se falhar/corromper, tenta `biblia_desafio_save_v1_bak`; aplica **deep-merge** com `INITIAL_PROGRESS`.
   * `saveProgress(progress)`: valida e grava na chave principal e na `_bak`.
   * `exportProgressBase64()` e `importProgressBase64(code)`: backup manual em texto na tela de Configurações.
   * `getTodayKey()`: retorna `YYYY-MM-DD` local para controle do Desafio Diário e limite diário de presentes/anúncios.

**Critério de conclusão:** Testes simples de leitura/escrita, restauração via `_bak` e import/export Base64 funcionando no navegador.

---

## Fase 2 — Motores de Gameplay, Patentes, Economia e Anti-Repetição
**Objetivo:** Implementar toda a lógica pura do jogo (desacoplada da UI) para facilitar testes e manutenção.

1. **Criar `src/utils/questionLoader.ts`:**
   * Carregamento dinâmico (`import()`) dos pacotes JSON (`fases_001_150.json` até `fases_601_900.json` e `fases_extra.json`) com cache em memória do bloco atual.
   * Seleção da pergunta da fase atual e gerador determinístico do **Desafio Diário** pela data do aparelho, filtrando `historicoRecenteIds` (últimos `40–50` IDs).
2. **Criar `src/utils/rankLogic.ts`:**
   * Cálculo de pontos de patente: acerto sem dica (`+25`), com dica (`+10`), escala pela metade em `dificuldade: 1` para patentes `>= Escriba`, bônus de *streak* (`3+ = +5`, `5+ = +10`, `10+ = +15`), bônus de Fase Especial (`+25` extras / dobro de pontos de patente), erro (`-15`, zera *streak*, mínimo `0`).
   * Controle de `protecaoRebaixamento = 2` ao subir e regra anti-ioiô (`errosAbaixoCorte >= 2`).
   * Controle do selo **"Invicto"** (`fasesSemPulo >= 10` ao subir de patente, salvando em `patentesInvictasIds`).
3. **Criar `src/utils/economyLogic.ts`:**
   * Aplicação do teto `MAX_MOEDAS = 5000` e créditos por fase (`+10` normal, `+30` especial).
   * Regras de **Pular Fase** (máximo 1 por bloco de 10 fases; bloqueado ou custo `100` em Fase Especial).
   * Regra de **Segunda Chance** (`25 moedas`, máximo 1x por fase, desfaz o erro e mantém *streak*).
   * Regra do **Baú de Sabedoria** (a cada 25 fases com `>= 80%` de precisão e sem pulos no bloco).
   * Controle de limite diário do **Presente na Home** (máximo `5x/dia`) e do **Desafio Diário**.
   * Verificação automática de desbloqueio das **5 Conquistas** (incluindo `acertosNovoTestamento >= 100`) e atualização de `errosRecentesIds` (máximo 30) e `historicoRecenteIds` (máximo 50).

**Critério de conclusão:** Simulação completa de fluxo (acerto, erro, segunda chance, promoção, rebaixamento protegido, baú de 25 fases) validada sem erros de tipagem.

---

## Fase 3 — Produção e Validação do Banco de +900 Fases (JSON)
**Objetivo:** Popular o conteúdo bíblico com qualidade, ortografia revisada e zero falhas estruturais.

1. **Gerar os lotes em `src/data/` seguindo a curva de progressão:**
   * `fases_001_150.json`: Fases 1–100 (Jornada Inicial, 3 ou 4 alternativas, foco em perguntas conhecidas) + 101–150 (início do Caminho da Sabedoria, 4 alternativas).
   * `fases_151_300.json`: Fases 151–300 (Caminho da Sabedoria — mistura de Antigo e Novo Testamento).
   * `fases_301_600.json`: Fases 301–400 (Caminho da Sabedoria) + 401–600 (Conhecimento Profundo: profetas, reis, cartas apostólicas e parábolas).
   * `fases_601_900.json`: Fases 601–750 (Conhecimento Profundo) + 751–900+ (Mestre das Escrituras: perguntas difíceis e versículos para completar).
   * `fases_extra.json`: Expansões futuras e perguntas extras para Desafio Diário.
2. **Garantir variedade e estrutura:**
   * ~70% Quiz Clássico, ~20% Complete o Versículo, ~10% Quem Disse / Onde Aconteceu.
   * Todas as fases múltiplas de 10 marcadas/tratadas como **Fase Especial**.
   * Cada item com `referencia` (ex.: `Mateus 3:13`) e `curiosidade` educativa de 1 linha.
3. **Criar script validador de JSON** (ex.: `scripts/validateQuestions.mjs`):
   * Verificar se não há `id` ou `fase` duplicados, se `alternativas` tem 3–4 opções, se `correta` aponta para índice válido e se todos os campos obrigatórios estão preenchidos.

**Critério de conclusão:** Script de validação retorna `0` erros em todos os pacotes JSON (900+ fases prontas).

---

## Fase 4 — Interface Mobile-First, Acessibilidade e Feedback Silencioso
**Objetivo:** Construir uma interface rápida, legível para todas as idades (incluindo público 40+ e 60+) e 100% silenciosa.

1. **Estilos e Temas (`src/styles/app.css`):**
   * **Modo Claro (Pergaminho/Bege suave)** e **Modo Escuro (Noturno)**.
   * **3 escalas de fonte:** `normal`, `grande`, `extra-grande` via classes no container raiz.
   * Animações CSS leves de acerto, erro, promoção de patente e abertura do Baú de Sabedoria.
   * Reserva de `padding-bottom` nos menus para acomodar o Banner do AdMob sem cobrir botões.
2. **Telas e Modais (`src/components/`):**
   * `HomeScreen.tsx`: resumo de patente + selo Invicto, saldo de moedas, *streak*, botão Jogar (Fase Atual), acesso ao Desafio Diário, Revisão de Erros e Presente na Home (`+40 Moedas Grátis` via anúncio, até 5x/dia).
   * `QuizScreen.tsx`: cabeçalho com fase/patente/moedas, cronômetro opcional de `20s` nas Fases Especiais, alternativas responsivas, barra de dicas (*50/50*, *Ver Referência*, *Pular* + opção grátis via anúncio), modal de **Segunda Chance** ao errar (`25 moedas` ou anúncio), tela pós-fase educativa (referência + curiosidade de 1 linha) e popup de **Baú de Sabedoria** (com opção `2x` via anúncio).
   * `DailyChallengeModal.tsx`: desafio diário offline pela data do aparelho, contador de *"Dias Seguidos Jogando"*, opção de `2x` recompensa e rodada extra via anúncio.
   * `RanksModal.tsx`: lista das 21 patentes (Pergaminho até Coroa Dourada) com destaque da atual e selos "Invicto".
   * `AchievementsModal.tsx`: lista das 5 medalhas com opção de resgate `2x` via anúncio.
   * `ReviewErrorsModal.tsx`: prática das últimas 30 perguntas erradas.
   * `SettingsModal.tsx`: alternar tema (Claro/Escuro), tamanho da fonte (`normal`/`grande`/`extra-grande`), vibração (`navigator.vibrate`), exibição da `traducaoBase` (`NVI / Almeida`), exportar/importar Base64 e reset seguro com confirmação.

**Critério de conclusão:** App 100% jogável no navegador (`npm run dev`), responsivo em viewport mobile (360×800), com Modo Claro/Escuro e fontes funcionando.

---

## Fase 5 — Integração do AdMob (`src/services/admob.ts`)
**Objetivo:** Implementar os 3 formatos de monetização do `cozinha-maluca` com segurança e fallback offline.

1. **Implementar `src/services/admob.ts`:**
   * `initAdMob()`: inicializa `@capacitor-community/admob` e pré-carrega Intersticial e Rewarded.
   * `showBanner()` / `hideBanner()`: exibe `ADAPTIVE_BANNER` apenas nos menus e oculta imediatamente ao entrar no `QuizScreen`.
   * `maybeShowQuizInterstitial(faseAtual)`: dispara a cada **4 quizzes concluídos** (nunca na Fase 1) e também ao errar sem Segunda Chance ou voltar para a Home após jogar pelo menos 2 fases, sempre respeitando `INTERSTITIAL_COOLDOWN_MS = 75_000` e `REWARDED_GRACE_MS = 60_000`.
   * `showRewardedAd()`: usado nos 8 pontos de recompensa (Presente na Home, Dica Grátis, Segunda Chance Grátis, 2x Fase Especial/Desafio Diário, 2x Baú de Sabedoria, Bônus de Honra `+25 pts`, 2x Conquista, Rodada Extra Desafio Diário). Só retorna `true` no evento `RewardAdPluginEvents.Rewarded`.
   * Fallback `Capacitor.isNativePlatform() === false` para testes no PC e flag `IS_PROD_ADS = false`.
2. **Conectar todos os ganchos na UI** garantindo que cada botão deixe claro que exibe um anúncio.

**Critério de conclusão:** Fluxos de Rewarded simulados no navegador e contadores de Intersticial (4 em 4 quizzes) e Banner (escondido no Quiz) validados.

---

## Fase 6 — Empacotamento Android (Capacitor 7) e Testes em Aparelho Real
**Objetivo:** Rodar o app nativamente no Android e validar offline, anúncios de teste e persistência.

1. **Gerar plataforma Android:**
   * `npm run build`
   * `npx cap add android`
   * `npx cap sync`
2. **Configurar projeto Android (`android/`):**
   * Ajustar `android/variables.gradle` (`minSdkVersion = 24`, `compileSdkVersion = 36`, `targetSdkVersion = 36`).
   * Adicionar `<meta-data>` com o **App ID de teste do AdMob** em `android/app/src/main/AndroidManifest.xml`.
   * Configurar ícone adaptativo (`512x512`) e splash screen.
3. **Bateria de testes no aparelho físico / emulador:**
   * Testar **100% em Modo Avião** (carregamento de fases, dicas, Desafio Diário, save no `localStorage` após fechar e reabrir o app).
   * Testar **com internet e IDs de teste**: Banner nos menus (sumindo no Quiz), Intersticial a cada 4 quizzes, Rewarded entregando recompensa só ao terminar o vídeo.
   * Testar vibração (`navigator.vibrate`), troca de tema e fonte extra-grande.

**Critério de conclusão:** APK de debug rodando liso no celular, sem crashes, com anúncios de teste e save persistente.

---

## Fase 7 — Assinatura, Produção e Publicação na Google Play
**Objetivo:** Gerar o `.aab` final assinado e publicar na Play Console com conformidade total.

1. **Preparar assinatura de Release:**
   * Gerar keystore `.jks` e configurar `android/keystore.properties` + `signingConfigs.release` em `android/app/build.gradle` (mesmo padrão do `cozinha-maluca`).
2. **Virar chaves para Produção:**
   * Criar App e blocos de anúncio reais no painel do **Google AdMob** (Banner, Intersticial, Rewarded).
   * Atualizar `AndroidManifest.xml` com o App ID real e mudar `IS_PROD_ADS = true` em `src/services/admob.ts` com os IDs reais.
3. **Gerar Build Final (`.aab`):**
   * `npm run build`
   * `npx cap sync`
   * No diretório `android/`: `./gradlew bundleRelease`
4. **Publicação na Play Console:**
   * Enviar `.aab` para faixa de Teste Interno / Produção.
   * Preencher **Segurança de Dados** (declarar coleta de ID de publicidade pelo SDK do AdMob), política de privacidade, classificação indicativa e formulário UMP/GDPR no AdMob se distribuir na UE/Reino Unido.
   * Subir ícone `512x512`, banner gráfico `1024x500` e screenshots no celular (Modo Claro e Modo Escuro).

**Critério de conclusão:** App aprovado e publicado na Google Play Store.
