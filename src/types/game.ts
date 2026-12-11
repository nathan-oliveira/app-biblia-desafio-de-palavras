export type QuestionType = 'quiz' | 'complete_versiculo' | 'quem_disse';

export type ThemeMode = 'claro' | 'escuro';

export type FontScale = 'normal' | 'grande' | 'extra-grande';

export type AppLocale = 'pt-BR' | 'en' | 'es' | 'fr';

export interface Question {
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

export interface RankTier {
  id: string;
  tier: number;
  nome: string;
  nomeKey?: string;
  tituloCompletoKey?: string;
  visualKey?: string;
  divisao: 'I' | 'II' | 'III';
  tituloCompleto: string;
  minPontos: number;
  maxPontos: number | null;
  visual: string;
  corBadge: string;
}

export interface Achievement {
  id: string;
  titulo: string;
  descricao: string;
  tituloKey: string;
  descricaoKey: string;
  recompensaMoedas: number;
}

export interface HintsInventory {
  eliminarDuas: number;
  verReferencia: number;
  pularFase: number;
}

export interface BlockProgress {
  pulosNoBloco10: number;
  acertosNoBloco25: number;
  respondidasNoBloco25: number;
  usouPuloNoBloco25: boolean;
}

export interface DailyChallengeState {
  ultimaData: string;
  diasSeguidos: number;
  concluidoHoje: boolean;
  rodadaExtraUsadaHoje: boolean;
}

export interface DailyGiftState {
  ultimaData: string;
  usosHoje: number;
}

export interface PlayerStats {
  totalRespondidas: number;
  totalAcertos: number;
  totalErros: number;
  acertosNovoTestamento: number;
}

export interface PlayerSettings {
  vibracaoAtiva: boolean;
  somAtivo: boolean;
  tema: ThemeMode;
  tamanhoFonte: FontScale;
  traducaoBase: string;
  idioma: AppLocale;
  idiomaSelecionado: boolean;
}

export interface MenuTutorialsState {
  mapa: boolean;
  patentes: boolean;
  conquistas: boolean;
  revisao: boolean;
}

export interface PlayerProgress {
  versaoSave: number;
  faseAtual: number;
  maiorFaseAlcancada: number;
  pontosPatente: number;
  patenteAtualId: string;
  maiorPatenteId: string;
  protecaoRebaixamento: number;
  errosAbaixoCorte: number;
  fasesSemPulo: number;
  patentesInvictasIds: string[];
  streakAtual: number;
  melhorStreak: number;
  moedasSabedoria: number;
  tentativasSegundaChance: number;
  dicasDisponiveis: HintsInventory;
  blocoAtual: BlockProgress;
  desafioDiario: DailyChallengeState;
  presenteDiario: DailyGiftState;
  errosRecentesIds: number[];
  historicoRecenteIds: number[];
  conquistasDesbloqueadas: string[];
  estatisticas: PlayerStats;
  configuracoes: PlayerSettings;
  tutorialConcluido: boolean;
  tutorialQuizConcluido: boolean;
  tutoriaisMenus: MenuTutorialsState;
}
