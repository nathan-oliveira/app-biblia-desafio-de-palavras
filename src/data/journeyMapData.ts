export type LandmarkType =
  | 'village'
  | 'temple'
  | 'island'
  | 'walled_city'
  | 'colosseum'
  | 'mountain';

export interface BiblicalCity {
  id: string;
  order: number;
  mapChapter: 1 | 2 | 3;
  name: string;
  subtitle: string;
  landmarkType: LandmarkType;
  startPhase: number;
  endPhase: number;
  xPct: number; // porcentagem horizontal (0-100)
  yPct: number; // porcentagem vertical (0-100, de baixo para cima)
}

export const MAP_CHAPTERS = [
  { id: 1 as const, shortLabel: 'Jesus', title: 'Caminhos de Jesus', range: 'Fases 1–300' },
  { id: 2 as const, shortLabel: 'Apóstolos', title: 'Viagens dos Apóstolos', range: 'Fases 301–600' },
  { id: 3 as const, shortLabel: 'Profetas', title: 'Patriarcas e Profetas', range: 'Fases 601–900+' },
];

export const BIBLICAL_CITIES: BiblicalCity[] = [
  // Mapa I — Caminhos de Jesus (Fases 1-300)
  { id: 'belem', order: 1, mapChapter: 1, name: 'Belém', subtitle: 'Nascimento de Jesus', landmarkType: 'village', startPhase: 1, endPhase: 30, xPct: 58, yPct: 90 },
  { id: 'nazare', order: 2, mapChapter: 1, name: 'Nazaré', subtitle: 'Infância e sinagoga', landmarkType: 'village', startPhase: 31, endPhase: 60, xPct: 26, yPct: 81 },
  { id: 'jordao', order: 3, mapChapter: 1, name: 'Rio Jordão', subtitle: 'Batismo por João', landmarkType: 'mountain', startPhase: 61, endPhase: 90, xPct: 74, yPct: 72 },
  { id: 'deserto', order: 4, mapChapter: 1, name: 'Deserto da Judeia', subtitle: '40 dias de vitória', landmarkType: 'mountain', startPhase: 91, endPhase: 120, xPct: 30, yPct: 63 },
  { id: 'cana', order: 5, mapChapter: 1, name: 'Caná', subtitle: 'Primeiro milagre', landmarkType: 'village', startPhase: 121, endPhase: 150, xPct: 72, yPct: 54 },
  { id: 'cafarnaum', order: 6, mapChapter: 1, name: 'Cafarnaum', subtitle: 'Milagres e curas', landmarkType: 'walled_city', startPhase: 151, endPhase: 180, xPct: 28, yPct: 45 },
  { id: 'galileia', order: 7, mapChapter: 1, name: 'Mar da Galileia', subtitle: 'A tempestade acalmada', landmarkType: 'island', startPhase: 181, endPhase: 210, xPct: 62, yPct: 36 },
  { id: 'samaria', order: 8, mapChapter: 1, name: 'Samaria', subtitle: 'Água da vida no poço', landmarkType: 'village', startPhase: 211, endPhase: 240, xPct: 28, yPct: 27 },
  { id: 'betania', order: 9, mapChapter: 1, name: 'Betânia', subtitle: 'Casa de Lázaro e Marta', landmarkType: 'village', startPhase: 241, endPhase: 270, xPct: 74, yPct: 18 },
  { id: 'jerusalem', order: 10, mapChapter: 1, name: 'Jerusalém', subtitle: 'Cruz e ressurreição', landmarkType: 'temple', startPhase: 271, endPhase: 300, xPct: 48, yPct: 9 },

  // Mapa II — Viagens dos Apóstolos (Fases 301-600)
  { id: 'jope', order: 11, mapChapter: 2, name: 'Jope', subtitle: 'Visão de Pedro', landmarkType: 'walled_city', startPhase: 301, endPhase: 330, xPct: 28, yPct: 90 },
  { id: 'damasco', order: 12, mapChapter: 2, name: 'Damasco', subtitle: 'Conversão de Saulo', landmarkType: 'walled_city', startPhase: 331, endPhase: 360, xPct: 74, yPct: 81 },
  { id: 'antioquia', order: 13, mapChapter: 2, name: 'Antioquia', subtitle: 'Chamados de cristãos', landmarkType: 'temple', startPhase: 361, endPhase: 390, xPct: 70, yPct: 72 },
  { id: 'chipre', order: 14, mapChapter: 2, name: 'Chipre', subtitle: 'Primeira viagem missionária', landmarkType: 'island', startPhase: 391, endPhase: 420, xPct: 44, yPct: 63 },
  { id: 'listra', order: 15, mapChapter: 2, name: 'Listra', subtitle: 'Fé e perseverança', landmarkType: 'village', startPhase: 421, endPhase: 450, xPct: 74, yPct: 54 },
  { id: 'filipos', order: 16, mapChapter: 2, name: 'Filipos', subtitle: 'Louvor na prisão', landmarkType: 'walled_city', startPhase: 451, endPhase: 480, xPct: 26, yPct: 45 },
  { id: 'atenas', order: 17, mapChapter: 2, name: 'Atenas', subtitle: 'Discurso no Areópago', landmarkType: 'temple', startPhase: 481, endPhase: 510, xPct: 68, yPct: 36 },
  { id: 'corinto', order: 18, mapChapter: 2, name: 'Corinto', subtitle: 'Igreja e cartas de amor', landmarkType: 'temple', startPhase: 511, endPhase: 540, xPct: 32, yPct: 27 },
  { id: 'efeso', order: 19, mapChapter: 2, name: 'Éfeso', subtitle: 'Armadura de Deus', landmarkType: 'temple', startPhase: 541, endPhase: 570, xPct: 74, yPct: 18 },
  { id: 'roma', order: 20, mapChapter: 2, name: 'Roma', subtitle: 'Testemunho até os confins', landmarkType: 'colosseum', startPhase: 571, endPhase: 600, xPct: 38, yPct: 9 },

  // Mapa III — Patriarcas e Profetas (Fases 601-900+)
  { id: 'eden', order: 21, mapChapter: 3, name: 'Jardim do Éden', subtitle: 'Princípio da criação', landmarkType: 'mountain', startPhase: 601, endPhase: 630, xPct: 52, yPct: 90 },
  { id: 'ur', order: 22, mapChapter: 3, name: 'Ur dos Caldeus', subtitle: 'Chamado de Abraão', landmarkType: 'walled_city', startPhase: 631, endPhase: 660, xPct: 74, yPct: 81 },
  { id: 'egito', order: 23, mapChapter: 3, name: 'Egito', subtitle: 'José governador e Êxodo', landmarkType: 'temple', startPhase: 661, endPhase: 690, xPct: 28, yPct: 72 },
  { id: 'mar_vermelho', order: 24, mapChapter: 3, name: 'Mar Vermelho', subtitle: 'Águas abertas por Deus', landmarkType: 'island', startPhase: 691, endPhase: 720, xPct: 66, yPct: 63 },
  { id: 'sinai', order: 25, mapChapter: 3, name: 'Monte Sinai', subtitle: 'Os Dez Mandamentos', landmarkType: 'mountain', startPhase: 721, endPhase: 750, xPct: 30, yPct: 54 },
  { id: 'jerico', order: 26, mapChapter: 3, name: 'Jericó', subtitle: 'Muralhas que caíram', landmarkType: 'walled_city', startPhase: 751, endPhase: 780, xPct: 74, yPct: 45 },
  { id: 'silo', order: 27, mapChapter: 3, name: 'Siló', subtitle: 'Chamado do jovem Samuel', landmarkType: 'village', startPhase: 781, endPhase: 810, xPct: 28, yPct: 36 },
  { id: 'hebrom', order: 28, mapChapter: 3, name: 'Hebrom', subtitle: 'Reinado de Davi', landmarkType: 'walled_city', startPhase: 811, endPhase: 840, xPct: 70, yPct: 27 },
  { id: 'carmelo', order: 29, mapChapter: 3, name: 'Monte Carmelo', subtitle: 'Fogo do céu com Elias', landmarkType: 'mountain', startPhase: 841, endPhase: 870, xPct: 30, yPct: 18 },
  { id: 'babilonia', order: 30, mapChapter: 3, name: 'Babilônia', subtitle: 'Fidelidade de Daniel', landmarkType: 'colosseum', startPhase: 871, endPhase: 920, xPct: 52, yPct: 9 },
];

export function getCityForPhase(fase: number): BiblicalCity {
  return (
    BIBLICAL_CITIES.find((c) => fase >= c.startPhase && fase <= c.endPhase) ??
    BIBLICAL_CITIES[BIBLICAL_CITIES.length - 1]
  );
}
