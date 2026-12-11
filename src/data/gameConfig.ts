import { Achievement, PlayerProgress, RankTier } from '../types/game';
import { getSystemLocale } from '../i18n';

export const SAVE_VERSION = 1;
export const MAX_MOEDAS = 5000;
export const MAX_ERROS_RECENTES = 30;
export const MAX_HISTORICO_RECENTE = 50;
export const MAX_PRESENTES_DIA = 5;
export const PRESENTE_HOME_MOEDAS = 40;

export const REWARD_FASE_NORMAL_MOEDAS = 10;
export const REWARD_FASE_ESPECIAL_MOEDAS = 30;
export const REWARD_DESAFIO_DIARIO_MOEDAS = 40;

export const COST_ELIMINAR_DUAS = 30;
export const COST_VER_REFERENCIA = 20;
export const COST_PULAR_FASE = 50;
export const COST_PULAR_FASE_ESPECIAL = 100;
export const COST_SEGUNDA_CHANCE = 25;

export const BAU_SABEDORIA_MOEDAS = 80;
export const BAU_SABEDORIA_PRECISAO_MIN = 0.8;

export const SPECIAL_PHASE_TIMER_SECONDS = 20;

export const RANK_TIERS: RankTier[] = [
  // Tier 1: Ouvinte (0 - 499)
  { id: 'ouvinte_1', tier: 1, nome: 'Ouvinte', nomeKey: 'ranks.names.listener', divisao: 'I', tituloCompleto: 'Ouvinte I', tituloCompletoKey: 'ranks.names.listener', minPontos: 0, maxPontos: 165, visual: 'Pergaminho simples (Bronze claro)', visualKey: 'ranks.visuals.listener', corBadge: '#a67c52' },
  { id: 'ouvinte_2', tier: 1, nome: 'Ouvinte', nomeKey: 'ranks.names.listener', divisao: 'II', tituloCompleto: 'Ouvinte II', tituloCompletoKey: 'ranks.names.listener', minPontos: 166, maxPontos: 332, visual: 'Pergaminho simples (Bronze claro)', visualKey: 'ranks.visuals.listener', corBadge: '#a67c52' },
  { id: 'ouvinte_3', tier: 1, nome: 'Ouvinte', nomeKey: 'ranks.names.listener', divisao: 'III', tituloCompleto: 'Ouvinte III', tituloCompletoKey: 'ranks.names.listener', minPontos: 333, maxPontos: 499, visual: 'Pergaminho simples (Bronze claro)', visualKey: 'ranks.visuals.listener', corBadge: '#a67c52' },

  // Tier 2: Aprendiz da Palavra (500 - 1.499)
  { id: 'aprendiz_1', tier: 2, nome: 'Aprendiz da Palavra', nomeKey: 'ranks.names.wordApprentice', divisao: 'I', tituloCompleto: 'Aprendiz da Palavra I', tituloCompletoKey: 'ranks.names.wordApprentice', minPontos: 500, maxPontos: 832, visual: 'Livro aberto (Bronze polido)', visualKey: 'ranks.visuals.wordApprentice', corBadge: '#cd7f32' },
  { id: 'aprendiz_2', tier: 2, nome: 'Aprendiz da Palavra', nomeKey: 'ranks.names.wordApprentice', divisao: 'II', tituloCompleto: 'Aprendiz da Palavra II', tituloCompletoKey: 'ranks.names.wordApprentice', minPontos: 833, maxPontos: 1165, visual: 'Livro aberto (Bronze polido)', visualKey: 'ranks.visuals.wordApprentice', corBadge: '#cd7f32' },
  { id: 'aprendiz_3', tier: 2, nome: 'Aprendiz da Palavra', nomeKey: 'ranks.names.wordApprentice', divisao: 'III', tituloCompleto: 'Aprendiz da Palavra III', tituloCompletoKey: 'ranks.names.wordApprentice', minPontos: 1166, maxPontos: 1499, visual: 'Livro aberto (Bronze polido)', visualKey: 'ranks.visuals.wordApprentice', corBadge: '#cd7f32' },

  // Tier 3: Peregrino (1.500 - 2.999)
  { id: 'peregrino_1', tier: 3, nome: 'Peregrino', nomeKey: 'ranks.names.pilgrim', divisao: 'I', tituloCompleto: 'Peregrino I', tituloCompletoKey: 'ranks.names.pilgrim', minPontos: 1500, maxPontos: 1999, visual: 'Cajado e sandálias (Prata)', visualKey: 'ranks.visuals.pilgrim', corBadge: '#8b9bb4' },
  { id: 'peregrino_2', tier: 3, nome: 'Peregrino', nomeKey: 'ranks.names.pilgrim', divisao: 'II', tituloCompleto: 'Peregrino II', tituloCompletoKey: 'ranks.names.pilgrim', minPontos: 2000, maxPontos: 2499, visual: 'Cajado e sandálias (Prata)', visualKey: 'ranks.visuals.pilgrim', corBadge: '#8b9bb4' },
  { id: 'peregrino_3', tier: 3, nome: 'Peregrino', nomeKey: 'ranks.names.pilgrim', divisao: 'III', tituloCompleto: 'Peregrino III', tituloCompletoKey: 'ranks.names.pilgrim', minPontos: 2500, maxPontos: 2999, visual: 'Cajado e sandálias (Prata)', visualKey: 'ranks.visuals.pilgrim', corBadge: '#8b9bb4' },

  // Tier 4: Escriba (3.000 - 4.999)
  { id: 'escriba_1', tier: 4, nome: 'Escriba', nomeKey: 'ranks.names.scribe', divisao: 'I', tituloCompleto: 'Escriba I', tituloCompletoKey: 'ranks.names.scribe', minPontos: 3000, maxPontos: 3665, visual: 'Pena e rolo selado (Prata nobre)', visualKey: 'ranks.visuals.scribe', corBadge: '#64748b' },
  { id: 'escriba_2', tier: 4, nome: 'Escriba', nomeKey: 'ranks.names.scribe', divisao: 'II', tituloCompleto: 'Escriba II', tituloCompletoKey: 'ranks.names.scribe', minPontos: 3666, maxPontos: 4332, visual: 'Pena e rolo selado (Prata nobre)', visualKey: 'ranks.visuals.scribe', corBadge: '#64748b' },
  { id: 'escriba_3', tier: 4, nome: 'Escriba', nomeKey: 'ranks.names.scribe', divisao: 'III', tituloCompleto: 'Escriba III', tituloCompletoKey: 'ranks.names.scribe', minPontos: 4333, maxPontos: 4999, visual: 'Pena e rolo selado (Prata nobre)', visualKey: 'ranks.visuals.scribe', corBadge: '#64748b' },

  // Tier 5: Conselheiro (5.000 - 7.499)
  { id: 'conselheiro_1', tier: 5, nome: 'Conselheiro', nomeKey: 'ranks.names.counselor', divisao: 'I', tituloCompleto: 'Conselheiro I', tituloCompletoKey: 'ranks.names.counselor', minPontos: 5000, maxPontos: 5832, visual: 'Candelabro / Menorá (Ouro)', visualKey: 'ranks.visuals.counselor', corBadge: '#d4af37' },
  { id: 'conselheiro_2', tier: 5, nome: 'Conselheiro', nomeKey: 'ranks.names.counselor', divisao: 'II', tituloCompleto: 'Conselheiro II', tituloCompletoKey: 'ranks.names.counselor', minPontos: 5833, maxPontos: 6665, visual: 'Candelabro / Menorá (Ouro)', visualKey: 'ranks.visuals.counselor', corBadge: '#d4af37' },
  { id: 'conselheiro_3', tier: 5, nome: 'Conselheiro', nomeKey: 'ranks.names.counselor', divisao: 'III', tituloCompleto: 'Conselheiro III', tituloCompletoKey: 'ranks.names.counselor', minPontos: 6666, maxPontos: 7499, visual: 'Candelabro / Menorá (Ouro)', visualKey: 'ranks.visuals.counselor', corBadge: '#d4af37' },

  // Tier 6: Mestre das Escrituras (7.500 - 10.999)
  { id: 'mestre_1', tier: 6, nome: 'Mestre das Escrituras', nomeKey: 'ranks.names.scriptureMaster', divisao: 'I', tituloCompleto: 'Mestre das Escrituras I', tituloCompletoKey: 'ranks.names.scriptureMaster', minPontos: 7500, maxPontos: 8665, visual: 'Escudo e coroa de louros (Platina/Safira)', visualKey: 'ranks.visuals.scriptureMaster', corBadge: '#2563eb' },
  { id: 'mestre_2', tier: 6, nome: 'Mestre das Escrituras', nomeKey: 'ranks.names.scriptureMaster', divisao: 'II', tituloCompleto: 'Mestre das Escrituras II', tituloCompletoKey: 'ranks.names.scriptureMaster', minPontos: 8666, maxPontos: 9832, visual: 'Escudo e coroa de louros (Platina/Safira)', visualKey: 'ranks.visuals.scriptureMaster', corBadge: '#2563eb' },
  { id: 'mestre_3', tier: 6, nome: 'Mestre das Escrituras', nomeKey: 'ranks.names.scriptureMaster', divisao: 'III', tituloCompleto: 'Mestre das Escrituras III', tituloCompletoKey: 'ranks.names.scriptureMaster', minPontos: 9833, maxPontos: 10999, visual: 'Escudo e coroa de louros (Platina/Safira)', visualKey: 'ranks.visuals.scriptureMaster', corBadge: '#2563eb' },

  // Tier 7: Guardião da Palavra (11.000+)
  { id: 'guardiao_1', tier: 7, nome: 'Guardião da Palavra', nomeKey: 'ranks.names.wordGuardian', divisao: 'I', tituloCompleto: 'Guardião da Palavra I', tituloCompletoKey: 'ranks.names.wordGuardian', minPontos: 11000, maxPontos: 12999, visual: 'Coroa dourada radiante (Diamante/Ouro Real)', visualKey: 'ranks.visuals.wordGuardian', corBadge: '#7c3aed' },
  { id: 'guardiao_2', tier: 7, nome: 'Guardião da Palavra', nomeKey: 'ranks.names.wordGuardian', divisao: 'II', tituloCompleto: 'Guardião da Palavra II', tituloCompletoKey: 'ranks.names.wordGuardian', minPontos: 13000, maxPontos: 14999, visual: 'Coroa dourada radiante (Diamante/Ouro Real)', visualKey: 'ranks.visuals.wordGuardian', corBadge: '#7c3aed' },
  { id: 'guardiao_3', tier: 7, nome: 'Guardião da Palavra', nomeKey: 'ranks.names.wordGuardian', divisao: 'III', tituloCompleto: 'Guardião da Palavra III', tituloCompletoKey: 'ranks.names.wordGuardian', minPontos: 15000, maxPontos: null, visual: 'Coroa dourada radiante (Diamante/Ouro Real)', visualKey: 'ranks.visuals.wordGuardian', corBadge: '#7c3aed' },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'primeiro_passo',
    titulo: 'Primeiro Passo',
    descricao: 'Completar a Fase 1.',
    tituloKey: 'achievements.firstStep.title',
    descricaoKey: 'achievements.firstStep.description',
    recompensaMoedas: 30,
  },
  {
    id: 'imbativel',
    titulo: 'Imbatível',
    descricao: 'Acertar 15 perguntas seguidas sem errar.',
    tituloKey: 'achievements.unbeatable.title',
    descricaoKey: 'achievements.unbeatable.description',
    recompensaMoedas: 60,
  },
  {
    id: 'conhecedor_evangelhos',
    titulo: 'Conhecedor dos Evangelhos',
    descricao: 'Acertar 100 perguntas do Novo Testamento.',
    tituloKey: 'achievements.gospels.title',
    descricaoKey: 'achievements.gospels.description',
    recompensaMoedas: 100,
  },
  {
    id: 'veterano',
    titulo: 'Veterano',
    descricao: 'Chegar à Fase 500.',
    tituloKey: 'achievements.veteran.title',
    descricaoKey: 'achievements.veteran.description',
    recompensaMoedas: 150,
  },
  {
    id: 'lenda_biblica',
    titulo: 'Lenda Bíblica',
    descricao: 'Alcançar a patente Guardião da Palavra.',
    tituloKey: 'achievements.legend.title',
    descricaoKey: 'achievements.legend.description',
    recompensaMoedas: 250,
  },
];

export const INITIAL_PROGRESS: PlayerProgress = {
  versaoSave: SAVE_VERSION,
  faseAtual: 1,
  maiorFaseAlcancada: 1,
  pontosPatente: 0,
  patenteAtualId: 'ouvinte_1',
  maiorPatenteId: 'ouvinte_1',
  protecaoRebaixamento: 0,
  errosAbaixoCorte: 0,
  fasesSemPulo: 0,
  patentesInvictasIds: [],
  streakAtual: 0,
  melhorStreak: 0,
  moedasSabedoria: 100,
  tentativasSegundaChance: 0,
  dicasDisponiveis: {
    eliminarDuas: 3,
    verReferencia: 2,
    pularFase: 1,
  },
  blocoAtual: {
    pulosNoBloco10: 0,
    acertosNoBloco25: 0,
    respondidasNoBloco25: 0,
    usouPuloNoBloco25: false,
  },
  desafioDiario: {
    ultimaData: '',
    diasSeguidos: 0,
    concluidoHoje: false,
    rodadaExtraUsadaHoje: false,
  },
  presenteDiario: {
    ultimaData: '',
    usosHoje: 0,
  },
  errosRecentesIds: [],
  historicoRecenteIds: [],
  conquistasDesbloqueadas: [],
  estatisticas: {
    totalRespondidas: 0,
    totalAcertos: 0,
    totalErros: 0,
    acertosNovoTestamento: 0,
  },
  configuracoes: {
    vibracaoAtiva: true,
    somAtivo: true,
    tema: 'escuro',
    tamanhoFonte: 'normal',
    traducaoBase: 'NVI / Almeida',
    idioma: getSystemLocale() ?? 'pt-BR',
    idiomaSelecionado: getSystemLocale() !== null,
  },
  tutorialConcluido: false,
  tutorialQuizConcluido: false,
  tutoriaisMenus: {
    mapa: false,
    patentes: false,
    conquistas: false,
    revisao: false,
  },
};
