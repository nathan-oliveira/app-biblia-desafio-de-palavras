# Plano de Internacionalização — 4 Idiomas

## Objetivo

Transformar o **Bíblia: Desafio de Palavras** em um aplicativo multilíngue com suporte completo a:

- Português — `pt-BR`
- Inglês — `en`
- Espanhol — `es`
- Francês — `fr`

A implementação deve funcionar no aplicativo Android criado com React, Vite e Capacitor, preservar o progresso existente e manter todas as perguntas bíblicas disponíveis em cada idioma.

## Princípios

1. **Separar interface e conteúdo.** Textos de telas e mensagens vão para arquivos de tradução; perguntas vão para dados de localização.
2. **Um mesmo idioma em todo o aplicativo.** O usuário não deve alternar entre interface em português e conteúdo em inglês sem uma regra clara.
3. **Não quebrar saves antigos.** Jogadores com progresso existente devem continuar na versão atualizada.
4. **Não traduzir automaticamente em tempo de execução.** Traduções humanas são necessárias para preservar precisão bíblica, naturalidade e ortografia.
5. **Usar fallback seguro.** Quando uma tradução estiver ausente, o sistema deve utilizar português brasileiro, mas nunca mostrar textos indefinidos ou vazios.
6. **Preservar IDs.** Os identificadores das fases e das perguntas não podem mudar entre idiomas.

## Idioma padrão e seleção

- Idioma inicial: idioma do dispositivo, quando houver suporte.
- Idiomas suportados: `pt-BR`, `en`, `es`, `fr`.
- Idioma padrão de fallback: `pt-BR`.
- Se o idioma do dispositivo for espanhol neutro ou uma variante regional, normalizar para `es`.
- Fazer o mesmo para variantes de inglês e francês.
- Se o idioma do dispositivo não estiver entre os quatro suportados, abrir uma tela única de seleção na primeira execução, com as opções Português, English, Español e Français.
- O usuário deve confirmar uma opção nessa tela; o aplicativo não deve assumir automaticamente o português para esse caso sem escolha.
- Idiomas não suportados não devem ser exibidos na lista de seleção.
- O usuário poderá alterar o idioma posteriormente em Configurações.
- O idioma escolhido deve ser salvo no `PlayerProgress` e reaplicado ao abrir o aplicativo.
- Se não houver progresso salvo e o sistema não conseguir detectar um idioma compatível, a seleção inicial será obrigatória antes de entrar na tela principal.

Campos sugeridos:

```ts
export type AppLocale = 'pt-BR' | 'en' | 'es' | 'fr';

export interface PlayerSettings {
  // campos existentes...
  idioma: AppLocale;
}
```

Caso seja necessário separar idioma da tradução bíblica, o campo `traducaoBase` deve representar a tradução bíblica selecionada por idioma, não a interface em si.

## Arquitetura técnica

### Dependências

Adicionar uma biblioteca de internacionalização compatível com React, como `i18next` e `react-i18next`, ou manter uma solução própria mínima baseada em objetos TypeScript.

Para o projeto atual, uma solução própria pode ser suficiente no início:

```text
src/
  i18n/
    index.ts
    locale.ts
    pt-BR.ts
    en.ts
    es.ts
    fr.ts
```

### Estrutura recomendada

```text
src/i18n/
  locale.ts
  pt-BR.ts
  en.ts
  es.ts
  fr.ts

src/localized-data/
  pt-BR/
    fases_001_150.json
    fases_151_300.json
    fases_301_600.json
    fases_601_900.json
    fases_extra.json
  en/
    ...
  es/
    ...
  fr/
    ...
```

Manter os JSONs atuais inicialmente pode evitar grandes mudanças, mas os novos pacotes devem seguir o padrão localizado abaixo.

### Contratos de tradução

Os arquivos de interface devem ser agrupados por área:

- `common`: ações gerais como fechar, voltar, confirmar e continuar.
- `home`: tela inicial e resumo do progresso.
- `quiz`: perguntas, alternativas, dicas e resultados.
- `map`: mapa das fases e marcadores.
- `ranks`: patentes e níveis.
- `achievements`: conquistas.
- `review`: revisão de erros.
- `daily`: desafio diário e presentes.
- `settings`: configurações e backup.
- `tutorial`: tutoriais e onboarding.
- `ads`: textos relacionados a anúncio e recompensas.

Exemplo:

```ts
export const ptBR = {
  common: {
    close: 'Fechar',
    continue: 'Continuar',
    confirm: 'Confirmar',
  },
  quiz: {
    phase: 'Fase {{phase}}',
    reference: 'Referência',
  },
};
```

Usar identificadores estáveis em todos os idiomas e nunca usar texto em português como chave técnica.

## Conteúdo das perguntas

### Mudança no tipo de dados

A estrutura atual possui textos diretamente em cada objeto `Question`. Recomenda-se remover os textos específicos de idioma do modelo base e adicionar uma estrutura localizada:

```ts
export interface LocalizedQuestionContent {
  categoria: string;
  pergunta: string;
  alternativas: string[];
  referencia: string;
  curiosidade: string;
}

export interface Question {
  id: number;
  fase: number;
  tipo: QuestionType;
  dificuldade: 1 | 2 | 3;
  correta: number;
  conteudo: Partial<Record<AppLocale, LocalizedQuestionContent>>;
}
```

Uma segunda opção, mais simples para conversão inicial, é manter um JSON por idioma com os mesmos campos atuais:

```ts
interface LocalizedQuestion {
  id: number;
  fase: number;
  tipo: QuestionType;
  categoria: string;
  dificuldade: 1 | 2 | 3;
  pergunta: string;
  alternativas: string[];
  correta: number;
  referencia: string;
  curiosidade: string;
}
```

Nessa opção, todos os JSONs precisam compartilhar exatamente os mesmos `id`, `fase`, `tipo`, `dificuldade` e índice de resposta `correta`.

### Tradução bíblica

Os nomes dos livros e os versículos devem ser revisados por pessoas fluentes em cada idioma.

Traduções sugeridas:

- Português: NVI / Almeida
- Inglês: BÍBLIA em domínio público ou tradução aprovada para publicação
- Espanhol: Reina-Valera / NVI Español
- Francês: Louis Segond / BDS

Os nomes dos versículos e referências devem usar a nomenclatura natural de cada idioma.

Não usar textos bíblicos de tradução não licenciada sem validação jurídica.

### Categorias

Categorias como `Novo Testamento`, `Evangelhos` e `Pentateuco` não podem ser testadas por comparação literal em português.

Substituir verificações como comparação de texto por códigos estáveis:

```ts
export type BiblicalCategory =
  | 'pentateuco'
  | 'historicos'
  | 'poeticos'
  | 'profetas_maiores'
  | 'profetas_menores'
  | 'evangelhos'
  | 'atos'
  | 'epistolas_paulinas'
  | 'epistolas_gerais'
  | 'apocalipse';
```

Adicionando `categoriaId` à pergunta, enquanto `categoria` passa a ser apenas o nome exibido no idioma ativo.

## Carregamento de conteúdo

Atualizar `src/utils/questionLoader.ts` para receber o idioma atual:

```ts
getQuestionForPhase(fase, locale)
getDailyChallengeQuestion(dateKey, recentIds, locale, salt)
getQuestionsByIds(ids, locale)
```

Regras:

- Carregar somente os pacotes do idioma ativo.
- Aplicar fallback para `pt-BR` antes de mostrar uma pergunta incompleta.
- Validar quantidade de alternativas e índice da resposta correta.
- Usar cache separado por idioma.
- Trocar o pacote carregado imediatamente após o usuário mudar o idioma.
- Remover perguntas ou referências antigas da revisão ao trocar o idioma quando os dados forem carregados novamente.

## Patentes, conquistas e dados persistidos

Os nomes das patentes podem continuar armazenados por `id`, mas `nome`, `divisao` e `tituloCompleto` devem ser localizados.

Exemplo:

```ts
{ id: 'ouvinte_1', nomeKey: 'ranks.listener', tier: 1 }
```

A lista de 21 patentes em `gameConfig.ts` deve ser migrada para uma estrutura independente do texto exibido.

Conquistas também devem usar títulos e descrições por chave de tradução:

```ts
{
  id: 'primeiro_passo',
  tituloKey: 'achievements.firstStep.title',
  descricaoKey: 'achievements.firstStep.description',
  recompensaMoedas: 30,
}
```

O conteúdo de progresso continua identificado por IDs numéricos e IDs de conquistas. Isso permite que um backup seja transferido entre idiomas sem alterar o estado do jogo.

## Migração do save

A versão do save em `SAVE_VERSION` deve ser incrementada.

Adicionar migração em `src/utils/storage.ts`:

1. Detectar versões antigas sem `idioma`.
2. Detectar o idioma do dispositivo ou usar `pt-BR` como fallback.
3. Aplicar `idioma` ao objeto importado.
4. Preservar pontuação, fases, moedas, desafios e conquistas.
5. Validar campos novos antes de sobrescrever o progresso.
6. Testar importação/exportação de backup de versões antigas.

A mudança de idioma não deve zerar progresso, pontos, fases ou inventário.

## Interface

Alterar todos os componentes de tela para consumir o sistema de tradução:

- `App.tsx`
- `HomeScreen.tsx`
- `QuizScreen.tsx`
- `QuizTutorialOverlay.tsx`
- `JourneyMapModal.tsx`
- `RanksModal.tsx`
- `AchievementsModal.tsx`
- `ReviewErrorsModal.tsx`
- `DailyChallengeModal.tsx`
- `SettingsModal.tsx`
- `OnboardingTour.tsx`
- `MenuGuideCard.tsx`

Também atualizar:

- Títulos e rótulos internos.
- Mensagens de feedback.
- Alertas nativos e confirmações.
- Conteúdo para leitores de tela.
- Textos alternativos e `aria-label`.
- Notificações locais, caso existam.
- Unidades como moeda, pontos, fases e porcentagem.

## Configurações de idioma

Adicionar em `SettingsModal.tsx` uma seção chamada **Idioma** com quatro opções:

- Português
- English
- Español
- Français

A seleção deve:

- Ser aplicada imediatamente sem reiniciar o app.
- Atualizar data, categorias e perguntas.
- Atualizar patentes e conquistas.
- Atualizar tutorial e menus.
- Persistir no save.
- Informar o usuário apenas quando uma tradução estiver incompleta.

## Números, datas e pluralização

Usar `Intl.NumberFormat` e `Intl.DateTimeFormat` ao exibir valores do usuário:

```ts
Intl.NumberFormat(locale).format(pontos)
Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date)
```

Não concatenar frases manualmente em português. Usar pluralização do sistema i18n.

Exemplo de problemas a evitar:

- `1 fase` versus `2 fases`.
- `1 conquista desbloqueada` versus várias conquistas.
- Formatação de moeda e pontos.
- Ordem de palavras em frases como `Fase 1 • Evangelhos`.

## Layout e acessibilidade

Após traduzir para inglês, espanhol e francês:

- Testar títulos longos em telas pequenas.
- Permitir quebra de linha em títulos e cartões.
- Não usar altura fixa para cards que contenham texto traduzido.
- Evitar textos truncados em botões.
- Aumentar margens para palavras francesas e espanholas mais longas.
- Validar contraste e tamanho de fonte nos 4 idiomas.
- Garantir que todos os controles tenham `aria-label` localizado.
- Revisar ordem de leitura por leitores de tela.

## Play Store e Android

### Versões da loja

Preparar configurações separadas para cada idioma:

- Nome do aplicativo.
- Descrição curta.
- Descrição longa.
- O que há de novo.
- Categorias e palavras-chave.
- Capturas de tela localizadas.
- Ícones e imagens com texto localizado.

O Android deve manter o locale correto ao voltar à atividade após configurações ou anúncios.

Revisar `AndroidManifest.xml` e recursos de `android/app/src/main/res/values-*` apenas se forem usados recursos nativos com texto visível.

## Quantidade de conteúdo

O projeto possui pacotes para 900 fases e um pacote extra.

Para a versão inicial multilíngue, definir uma prioridade:

1. `pt-BR`: conteúdo completo atual.
2. `en`: 900 fases + extras.
3. `es`: 900 fases + extras.
4. `fr`: 900 fases + extras.

Se a tradução completa estiver fora do prazo da primeira versão, lançar os idiomas em etapas:

- Etapa piloto: interface completa + primeiras 150 fases traduzidas.
- Etapa 2: fases 151 a 300.
- Etapa 3: fases 301 a 600.
- Etapa 4: fases 601 a 900 e extras.

## Estratégia de tradução

Para cada pergunta, registrar:

- Idioma.
- Texto original.
- Tradução revisada.
- Tradutor.
- Revisor bíblico.
- Status: rascunho, revisado ou aprovado.
- Observações teológicas, quando necessário.

Criar uma planilha intermediária ou arquivos CSV controlados antes da importação para JSON.

Não traduzir apenas por IA sem uma revisão humana responsável pela precisão bíblica.

## Validação automática

Adicionar scripts em `scripts/` para verificar:

- IDs presentes nos 4 idiomas.
- Mesmas fases nos 4 idiomas.
- Mesma quantidade de alternativas.
- Índice `correta` válido em todas as versões.
- Campos vazios.
- Chaves de interface ausentes.
- Chaves não utilizadas.
- Qualidade básica de caracteres e encoding UTF-8.
- Referências duplicadas ou categorias inválidas.
- Nome de arquivos e locale padronizados.

Exemplo de comandos futuros:

```text
npm run validate:i18n
npm run validate:questions
npm run build
npx cap sync android
```

## Testes

### Testes funcionais

- Abrir pela primeira vez em cada idioma do dispositivo.
- Alterar idioma em Configurações.
- Voltar às telas após fechar e abrir o app.
- Mudar idioma durante o quiz não
