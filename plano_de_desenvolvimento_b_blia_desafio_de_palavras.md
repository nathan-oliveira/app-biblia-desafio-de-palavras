# Plano de Desenvolvimento — **Bíblia: Desafio de Palavras**

## 1. Visão Geral do Projeto
* **Nome do App:** Bíblia: Desafio de Palavras
* **Plataforma Alvo:** Android (Play Store — `.aab` assinado via Capacitor 7)
* **Modo de Operação:** 100% Offline-First (sem necessidade de internet para jogar, carregar fases ou salvar progresso; internet usada apenas se o jogador optar por anúncios recompensados)
* **Proposta Central:** Jogo casual de perguntas e desafios sobre a Bíblia com **mais de 900 fases progressivas** e um **sistema competitivo de patentes/elos** baseado no desempenho do jogador.

---

## 2. Stack Tecnológica e Arquitetura (Padrão `cozinha-maluca`)

Para garantir alta performance no WebView, tipagem segura e empacotamento rápido para a Google Play, o projeto adota a mesma base tecnológica validada no **Cozinha Maluca**:

* **Frontend:** React 19 + TypeScript 5.7 (`strict: true`, `noUnusedLocals`, `noUnusedParameters`)
* **Bundler:** Vite 6 com `base: './'` (caminhos relativos obrigatórios para funcionar offline dentro do WebView do Android)
* **Ícones:** `lucide-react` (ícones vetoriais SVG leves, zero dependência de fontes externas ou internet)
* **Empacotamento Nativo:** Capacitor 7 (`@capacitor/core`, `@capacitor/android`, `@capacitor/cli`)
* **Feedback Tátil e Visual:** Animações CSS leves + vibração opcional (`navigator.vibrate`), sem áudio para manter o app silencioso e adequado para qualquer ambiente
* **Monetização Opcional (Híbrida):** `@capacitor-community/admob` v7 (com fallback seguro no navegador via `Capacitor.isNativePlatform()`)

### 2.1. Estrutura de Pastas Sugerida
```text
biblia-desafio-de-palavras-da-biblia/
├── android/                     # Projeto Android gerado pelo Capacitor (targetSdk 36, minSdk 24)
├── public/                      # Ícones e assets estáticos mínimos
├── src/
│   ├── components/              # Telas e modais (HomeScreen, QuizScreen, RanksModal, AchievementsModal, SettingsModal, DailyChallengeModal)
│   ├── data/
│   │   ├── gameConfig.ts        # Constantes, tabela de 21 patentes, conquistas e INITIAL_PROGRESS
│   │   ├── fases_001_150.json   # Nível Básico
│   │   ├── fases_151_300.json   # Nível Básico / Intermediário
│   │   ├── fases_301_600.json   # Nível Intermediário
│   │   ├── fases_601_900.json   # Nível Avançado / Desafios
│   │   └── fases_extra.json     # Expansões futuras
│   ├── services/
│   │   └── admob.ts             # Wrapper AdMob com cooldowns e proteção offline/browser
│   ├── styles/
│   │   └── app.css              # Temas (Claro Pergaminho / Escuro Noturno) e escalas de fonte
│   ├── types/
│   │   └── game.ts              # Interfaces TypeScript (Question, PlayerProgress, Rank, Achievement)
│   ├── utils/
│   │   ├── questionLoader.ts    # Carregamento dinâmico (lazy import) dos pacotes JSON
│   │   ├── rankLogic.ts         # Cálculo de MMR offline, streak e proteção de rebaixamento
│   │   └── storage.ts           # Persistência localStorage com deep-merge, backup _bak e Base64
│   ├── App.tsx
│   └── main.tsx
├── capacitor.config.ts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Arquitetura de Dados e Armazenamento (Sem Banco de Dados)

### 3.1. Banco Estático de Perguntas (Code-Splitting com Vite)
Para evitar lentidão na inicialização e não carregar 900+ objetos na memória de uma só vez, as perguntas ficam divididas em pacotes JSON dentro de `src/data/` e são carregadas sob demanda via **dynamic `import()`** em `src/utils/questionLoader.ts`:
* `fases_001_150.json` (Nível Básico)
* `fases_151_300.json` (Nível Básico / Intermediário)
* `fases_301_600.json` (Nível Intermediário)
* `fases_601_900.json` (Nível Avançado / Desafios)
* `fases_extra.json` (Expansões futuras)

> **Vantagem do Dynamic Import no Vite:** O Vite empacota cada JSON como um *chunk* local dentro de `dist/assets/`. No Android, o carregamento continua 100% offline e instantâneo, mas consumindo apenas a memória do bloco atual.

**Interface TypeScript e estrutura de cada objeto de pergunta (`src/types/game.ts`):**
```json
{
  "id": 1,
  "fase": 1,
  "tipo": "quiz",
  "categoria": "Evangelhos",
  "dificuldade": 1,
  "pergunta": "Em qual rio Jesus foi batizado por João Batista?",
  "alternativas": ["Rio Nilo", "Rio Jordão", "Rio Eufrates", "Rio Tigre"],
  "correta": 1,
  "referencia": "Mateus 3:13",
  "curiosidade": "O rio Jordão deságua no Mar Morto e foi palco de vários eventos bíblicos."
}
```
*(Tipos suportados: `"quiz"` | `"complete_versiculo"` | `"quem_disse"`)*

### 3.2. Persistência do Progresso (`localStorage` + Deep-Merge + Backup)
Todo o estado do jogador é salvo localmente em JSON com tipagem forte (`PlayerProgress`), tratamento de erro (`try/catch`), **deep-merge com `INITIAL_PROGRESS`** (para nunca quebrar saves antigos quando novas versões do app adicionarem campos) e chave secundária de backup automático.

* **Chave Principal:** `biblia_desafio_save_v1`
* **Chave de Backup:** `biblia_desafio_save_v1_bak`

**Estrutura do objeto salvo:**
```json
{
  "versaoSave": 1,
  "faseAtual": 1,
  "maiorFaseAlcancada": 1,
  "pontosPatente": 0,
  "patenteAtualId": "ouvinte_1",
  "maiorPatenteId": "ouvinte_1",
  "protecaoRebaixamento": 0,
  "errosAbaixoCorte": 0,
  "fasesSemPulo": 0,
  "patentesInvictasIds": [],
  "streakAtual": 0,
  "melhorStreak": 0,
  "moedasSabedoria": 100,
  "dicasDisponiveis": {
    "eliminarDuas": 3,
    "verReferencia": 2,
    "pularFase": 1
  },
  "blocoAtual": {
    "pulosNoBloco10": 0,
    "acertosNoBloco25": 0,
    "usouPuloNoBloco25": false
  },
  "desafioDiario": {
    "ultimaData": "2026-12-08",
    "diasSeguidos": 0,
    "concluidoHoje": false
  },
  "errosRecentesIds": [],
  "historicoRecenteIds": [],
  "conquistasDesbloqueadas": [],
  "estatisticas": {
    "totalRespondidas": 0,
    "totalAcertos": 0,
    "totalErros": 0,
    "acertosNovoTestamento": 0
  },
  "configuracoes": {
    "vibracaoAtiva": true,
    "tema": "claro",
    "tamanhoFonte": "normal",
    "traducaoBase": "NVI / Almeida"
  }
}
```

**Regras de Segurança do Save (`src/utils/storage.ts`):**
1. **Gravação Imediata:** Salvar no `localStorage` imediatamente após cada resposta confirmada e após compra/uso de dicas.
2. **Dupla Gravação (Backup Local):** Antes de sobrescrever a chave principal, validar o JSON e atualizar também a chave `_bak`. Se a chave principal corromper na leitura, restaurar automaticamente da `_bak`.
3. **Deep-Merge na Carga:** Ao carregar, mesclar `{ ...INITIAL_PROGRESS, ...parsed }` (incluindo subobjetos `dicasDisponiveis`, `desafioDiario`, `estatisticas`, `configuracoes`) para garantir retrocompatibilidade em updates na Play Store.
4. **Exportar / Importar Progresso:** Na tela de Configurações, permitir gerar um **código de backup em texto (Base64)** para o usuário copiar e guardar onde quiser, caso troque de celular.

---

## 4. Regras de Gameplay e Progressão (+900 Fases)

### 4.1. Estrutura das 900+ Fases
* **Fases 1 a 100 (Jornada Inicial):** 3 ou 4 alternativas, perguntas conhecidas, sem limite rígido de tempo, foco em ensinar a interface e gerar ritmo.
* **Fases 101 a 400 (Caminho da Sabedoria):** 4 alternativas, mistura de Antigo e Novo Testamento, introdução de desafios temáticos.
* **Fases 401 a 750 (Conhecimento Profundo):** Perguntas sobre profetas, reis, cartas apostólicas, parábolas e detalhes de contexto.
* **Fases 751 a 900+ (Mestre das Escrituras):** Perguntas difíceis, versículos para completar e fases especiais de alta pontuação.

### 4.2. Tipos de Desafios (Variedade sem Sair do Tema)
Para honrar o nome **"Desafio de Palavras"** e evitar monotonia ao longo de 900 fases, alternar 3 formatos leves dentro da mesma tela:
1. **Quiz Clássico (70% das fases):** Pergunta direta com 4 opções.
2. **Complete o Versículo (20% das fases):** Um versículo famoso com uma palavra-chave faltando (ex.: *"O Senhor é o meu ______, nada me faltará"*).
3. **Quem Disse / Onde Aconteceu (10% das fases):** Frase marcante ou evento para identificar o personagem ou livro bíblico.

### 4.3. Fases Especiais ("Desafio de Ouro" a cada 10 níveis)
* Nas fases múltiplas de 10 (`10, 20, 30... 900`), o jogador enfrenta uma **Fase Especial**:
  * Possui um cronômetro opcional de **20 segundos** (ou bônus extra de pontos por velocidade).
  * Concede **o dobro de Pontos de Patente** e moedas extras ao vencer.

### 4.4. Anti-Repetição Inteligente (900+ Fases)
* Manter no save o array `historicoRecenteIds` com os **últimos 40 a 50 IDs** de perguntas respondidas (em conjunto com `errosRecentesIds`).
* Ao sortear perguntas para o **Desafio Diário**, **Modo Revisão** ou blocos de expansão, filtrar primeiro qualquer ID presente em `historicoRecenteIds` para evitar que perguntas parecidas ou recém-vistas apareçam em sequência.

---

## 5. Sistema de Patentes (Estilo Competitivo)

O jogador sobe ou desce de patente conforme sua precisão nas fases, criando sensação real de mérito e evolução mesmo jogando offline.

### 5.1. Regras de Pontuação (MMR Offline)
* **Acerto de primeira (sem usar dica):** `+25 pts`
* **Acerto usando dica:** `+10 pts`
* **Escala por dificuldade vs. Patente:** Fases de dificuldade maior ou Fases Especiais pagam mais pontos; porém, a partir da patente **Escriba**, perguntas de `dificuldade: 1` concedem **metade dos pontos base** (evitando *farm* fácil no topo).
* **Bônus de Sequência (*Streak*):**
  * 3 acertos seguidos: `+5 pts` extras por fase
  * 5 acertos seguidos: `+10 pts` extras por fase
  * 10+ acertos seguidos: `+15 pts` extras por fase
* **Bônus Fase Especial (múltiplo de 10):** `+25 pts` extras
* **Erro na resposta:** `-15 pts` (zerando a *streak* atual; a pontuação nunca fica abaixo de `0`).
* **Rebaixamento protegido e anti-ioiô (estilo Elo):**
  * Ao subir para uma nova patente, o jogador ganha **2 rodadas de proteção** (`protecaoRebaixamento = 2`).
  * Mesmo após acabar a proteção, o jogador **não cai imediatamente** ao encostar 1 ponto abaixo da linha de corte: o rebaixamento só acontece se permanecer abaixo da faixa após **2 erros seguidos** (`errosAbaixoCorte >= 2`), evitando o "sobe e desce" irritante por 1 ponto.
* **Selo de "Invicto" na patente:** Se o jogador alcançar uma nova patente sem ter usado *Pular Fase* nas últimas 10 fases (`fasesSemPulo >= 10`), recebe um **selo/badge visual "Invicto"** naquela patente (`patentesInvictasIds`).

### 5.2. Tabela de Patentes (21 Níveis no Total)

| Tier | Patente | Divisões | Faixa de Pontos | Identidade Visual Sugerida |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Ouvinte** | I, II, III | `0 – 499 pts` | Pergaminho simples (Bronze claro) |
| **2** | **Aprendiz da Palavra** | I, II, III | `500 – 1.499 pts` | Livro aberto (Bronze polido) |
| **3** | **Peregrino** | I, II, III | `1.500 – 2.999 pts` | Cajado e sandálias (Prata) |
| **4** | **Escriba** | I, II, III | `3.000 – 4.999 pts` | Pena e rolo selado (Prata nobre) |
| **5** | **Conselheiro** | I, II, III | `5.000 – 7.499 pts` | Candelabro / Menorá (Ouro) |
| **6** | **Mestre das Escrituras** | I, II, III | `7.500 – 10.999 pts` | Escudo e coroa de louros (Platina/Safira) |
| **7** | **Guardião da Palavra** | I, II, III | `11.000+ pts` | Coroa dourada radiante (Diamante/Ouro Real) |

---

## 6. Sistema de Dicas, Economia e Monetização Híbrida

### 6.1. Economia Interna (100% Offline e Anti-Inflação)
O jogador ganha **Moedas de Sabedoria** ao passar de fase (`+10 moedas` por fase normal, `+30 moedas` em fases especiais), com **teto máximo de `5.000 moedas`** para evitar inflação e manter o valor das escolhas. As moedas podem ser usadas nas seguintes ajudas:
1. **50/50 — Eliminar Duas Erradas (`30 moedas`):** Remove 2 alternativas incorretas, deixando apenas 2 opções.
2. **Ver Referência Bíblica (`20 moedas`):** Exibe o livro e capítulo onde está a resposta (ex.: *Êxodo 14*) para ajudar o jogador a lembrar.
3. **Pular Fase sem Perder Pontos (`50 moedas`):** Avança para a próxima fase mantendo a patente intacta (não ganha pontos, mas não perde). **Limite justo:** máximo de **1 pulo por bloco de 10 fases**; em **Fases Especiais** (múltiplas de 10), o pulo não é permitido (ou custa o dobro: `100 moedas`).
4. **Segunda Chance — Desfazer Erro (`25 moedas`):** Ao errar uma pergunta, o jogador pode gastar `25 moedas` na hora (máximo **1 vez por fase**) para desfazer o erro, recuperar a *streak* e tentar novamente — criando um uso natural e valioso para as moedas acumuladas.

**Recompensa por Precisão — Baú de Sabedoria (a cada 25 fases):**
* Ao completar um bloco de **25 fases** mantendo alta taxa de acerto (ex.: `≥ 80%` de precisão no bloco) e **sem usar *Pular Fase***, o jogador desbloqueia um **Baú de Sabedoria** contendo `+80 moedas` + `1 dica 50/50`.

### 6.2. Estratégia de Monetização Máxima com AdMob (3 Formatos — Padrão `cozinha-maluca`)
Espelhando e expandindo a arquitetura de `src/services/admob.ts` do **Cozinha Maluca** (com `@capacitor-community/admob` v7), o app combina **3 formatos** para maximizar a receita sem derrubar a retenção na Play Store:

#### A. Anúncio Premiado (`Rewarded`) — Principal Fonte de Receita (Maior eCPM)
Como o jogador **escolhe** assistir em troca de benefício real, você pode colocar vários pontos naturais de alto engajamento sem irritar o usuário:
1. **Presente na Tela Inicial (`+40 Moedas Grátis`):** Botão em destaque na Home (com limite de até `5x por dia` para manter valor).
2. **Dica Grátis na Hora:** Se o jogador tentar usar *50/50*, *Ver Referência* ou *Pular Fase* sem moedas suficientes, oferecer *"Assistir anúncio para usar grátis"*.
3. **Segunda Chance Grátis no Erro:** Quando errar com *streak* alta (ou sem ter `25 moedas`), oferecer *"Assistir anúncio para desfazer erro e salvar sua sequência"*.
4. **2x Moedas na Fase Especial / Desafio Diário:** Botão **"Dobrar Recompensa (Anúncio)"** ao vencer uma Fase Especial (múltiplo de 10) ou o Desafio Diário.
5. **2x Baú de Sabedoria (a cada 25 fases):** Ao abrir o Baú de Sabedoria (`+80 moedas + 1 dica`), oferecer **"Abrir Baú em Dobro (Anúncio)"** para levar `+160 moedas + 2 dicas 50/50`.
6. **Bônus de Honra (+25 Pontos de Patente):** Em Fases Especiais ou perto de subir de patente, oferecer um botão opcional para ganhar **+25 pts extras de patente** assistindo a 1 vídeo.
7. **2x Prêmio de Conquista:** Ao desbloquear uma medalha (ex.: *Imbatível*, *Veterano*), oferecer resgate em dobro das moedas da conquista.
8. **Sessão Extra no Desafio Diário / Revisão:** Permitir jogar uma rodada extra do Desafio Diário no mesmo dia assistindo a 1 anúncio.

#### B. Anúncio Intersticial (`Interstitial`) — Automático e Controlado
* **Frequência principal:** Exibir **1 intersticial a cada 4 quizzes concluídos** (`QUIZZES_PER_INTERSTITIAL = 4`), sempre na transição ao clicar em **"Próxima Fase"** (nunca no meio da leitura da pergunta ou na Fase 1).
* **Gatilho secundário (saída/derrota):** Também pode disparar ao **errar uma fase sem usar Segunda Chance** ou ao **voltar para a Home** após jogar pelo menos 2 fases.
* **Proteções anti-frustração (do `cozinha-maluca`):**
  * **Cooldown mínimo (`INTERSTITIAL_COOLDOWN_MS`):** pelo menos **75 segundos** entre dois intersticiais seguidos.
  * **Período de graça após Premiado (`REWARDED_GRACE_MS`):** se o jogador acabou de assistir a um anúncio premiado, esperar **60 segundos** antes de mostrar qualquer intersticial (assim quem já assistiu Rewarded não é punido com Intersticial logo em seguida).
  * **Fallback offline:** se o usuário estiver sem internet ou o anúncio não estiver carregado (`prepareInterstitial()`), o jogo avança normalmente sem travar.

#### C. Banner Adaptativo (`ADAPTIVE_BANNER`) — Apenas nos Menus (Receita Contínua Segura)
* **Onde exibir:** Apenas nas telas de **Início, Patentes, Conquistas e Configurações**, posicionado na base com espaçamento seguro (`padding-bottom`) para nunca cobrir botões.
* **Regra de Ouro (igual ao `cozinha-maluca`):** **Sempre ocultar (`hideBanner()`) ao entrar na tela de Quiz**, onde o usuário toca rápido nas alternativas — evitando cliques acidentais (que causam punição/suspensão no AdMob) e mantendo a leitura confortável.

#### D. Regras Técnicas do `src/services/admob.ts`
* **Pré-carregamento automático:** Assim que um anúncio fecha, já chama `prepareInterstitial()` / `prepareRewarded()` em segundo plano para o próximo estar pronto.
* **Entrega segura da recompensa:** Só entrega moedas/dica/streak/pontos quando o evento `RewardAdPluginEvents.Rewarded` disparar (garantindo que o vídeo foi visto até o fim).
* **Modo Navegador (`npm run dev`):** `Capacitor.isNativePlatform()` retorna `false`, simulando recompensas instantaneamente para facilitar os testes locais.
* **Chaves Teste vs Produção:** Manter `IS_PROD_ADS = false` (IDs de teste oficiais do Google) durante todo o desenvolvimento e mudar para `true` apenas no build `.aab` final, com declaração de ID de publicidade na Play Console.

---

## 7. Feedback Tátil/Visual, UX e Retenção

### 7.1. Feedback Silencioso (Visual + Vibração Opcional)
Como é um jogo bíblico de leitura e reflexão (muitas vezes jogado à noite, no transporte ou em ambientes silenciosos), o app **não utiliza áudio**, focando em resposta instantânea e limpa:
* **Feedback Visual:** Destaque imediato em verde/dourado no acerto, shake suave em vermelho no erro e animação celebrativa ao subir de patente ou concluir Fase Especial.
* **Vibração Tátil (`navigator.vibrate`):** Pulso curto e discreto ao acertar, errar ou subir de patente (respeitando a opção `vibracaoAtiva` nas Configurações).

### 7.2. Engajamento, Educação e Acessibilidade
* **Desafio Diário Offline:** Baseado na data local (`getTodayKey()` no formato `YYYY-MM-DD`), libera 1 desafio especial por dia com bônus de moedas e contador de *"Dias Seguidos Jogando"*.
* **Tela de Pós-Fase Educativa:** Sempre que o jogador acertar (ou errar), mostrar rapidamente a **referência bíblica** e uma **curiosidade de 1 linha** antes de ir para a próxima fase.
* **Conquistas / Medalhas Desbloqueáveis:**
  * *Primeiro Passo:* Completar a Fase 1.
  * *Imbatível:* Acertar 15 perguntas seguidas sem errar.
  * *Conhecedor dos Evangelhos:* Acertar 100 perguntas do Novo Testamento.
  * *Veterano:* Chegar à Fase 500.
  * *Lenda Bíblica:* Alcançar a patente Guardião da Palavra.
* **Modo Revisão de Erros:** Salvar localmente os IDs das últimas 30 perguntas que o jogador errou (`errosRecentesIds`) para ele poder praticar e recuperar confiança.
* **Conforto Visual e Acessibilidade:**
  * **Modo Claro (Pergaminho/Bege suave)** e **Modo Escuro (Noturno para leitura antes de dormir)**.
  * Botão de **aumentar tamanho da fonte** (`normal` / `grande` / `extra-grande`), essencial para o público 40+ e 60+ anos.

---

## 8. Configuração Android e Publicação (Play Store)

Espelhando as configurações já testadas no `cozinha-maluca`:
* **`capacitor.config.ts`:**
  * `webDir: 'dist'`
  * `server: { androidScheme: 'https' }`
  * `android: { allowMixedContent: false, backgroundColor: '#...' }`
* **`android/variables.gradle`:** `minSdkVersion = 24`, `compileSdkVersion = 36`, `targetSdkVersion = 36` (compatível com as exigências atuais da Google Play).
* **Assinatura de Release:** Configurar `keystore.properties` + arquivo `.jks` no `android/app/build.gradle` para gerar o `.aab` assinado via Gradle (`./gradlew bundleRelease`).

---

## 9. Checklist de Desenvolvimento (Passo a Passo)

1. **Setup do Projeto (Vite + React + TS + Capacitor):** Inicializar projeto com `react`, `lucide-react`, `typescript`, `vite` (`base: './'`) e adicionar `@capacitor/core`, `@capacitor/android` e `@capacitor-community/admob`.
2. **Tipagem e Dados Base (`types/game.ts` e `data/gameConfig.ts`):** Definir interfaces, `INITIAL_PROGRESS`, tabela das 21 patentes e lista de conquistas.
3. **Motor de Save (`utils/storage.ts`):** Implementar `loadProgress()` com *deep-merge*, fallback automático da chave `_bak`, `saveProgress()` imediato e exportação/importação em Base64.
4. **Motor do Quiz e Patentes (`utils/rankLogic.ts`, `utils/questionLoader.ts`):** Implementar cálculo de pontos, *streak*, proteção de rebaixamento, lazy loading dos JSONs e feedback tátil/visual.
5. **Interface Mobile-First (`components/` e `styles/app.css`):** Construir as telas *Início*, *Jogo*, *Patentes*, *Conquistas*, *Revisão de Erros* e *Configurações* com suporte a Modo Claro/Escuro e 3 tamanhos de fonte.
6. **Criação do Conteúdo:** Estruturar e validar os pacotes JSON (`fases_001_150.json` até `fases_601_900.json`), revisando ortografia, alternativas e referências bíblicas.
7. **Integração AdMob e Build Android:** Configurar `services/admob.ts` (iniciando com `IS_PROD_ADS = false`), rodar `npm run build` + `npx cap sync`, testar no emulador/aparelho físico (incluindo persistência do `localStorage` ao fechar e reabrir o app) e gerar o `.aab` final com `IS_PROD_ADS = true`.
