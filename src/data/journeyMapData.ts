export interface BiblicalCity {
  id: string;
  order: number;
  mapChapter: 1 | 2 | 3;
  name: string;
  subtitle: string;
  startPhase: number;
  endPhase: number;
  x: number; // porcentagem horizontal (0-100)
  y: number; // posição vertical em px dentro do mapa (de baixo para cima)
}

export const MAP_CHAPTERS = [
  { id: 1 as const, title: 'Mapa I • Caminhos de Jesus', range: 'Fases 1–300' },
  { id: 2 as const, title: 'Mapa II • Viagens dos Apóstolos', range: 'Fases 301–600' },
  { id: 3 as const, title: 'Mapa III • Patriarcas e Profetas', range: 'Fases 601–900+' },
];

export const BIBLICAL_CITIES: BiblicalCity[] = [
  // Mapa I — Caminhos de Jesus (Fases 1-300, 30 fases por cidade)
  { id: 'belem', order: 1, mapChapter: 1, name: 'Belém', subtitle: 'Nascimento de Jesus', startPhase: 1, endPhase: 30, x: 52, y: 840 },
  { id: 'nazare', order: 2, mapChapter: 1, name: 'Nazaré', subtitle: 'Infância e sinagoga', startPhase: 31, endPhase: 60, x: 26, y: 755 },
  { id: 'jordao', order: 3, mapChapter: 1, name: 'Rio Jordão', subtitle: 'Batismo por João', startPhase: 61, endPhase: 90, x: 74, y: 670 },
  { id: 'deserto', order: 4, mapChapter: 1, name: 'Deserto da Judeia', subtitle: '40 dias de vitória', startPhase: 91, endPhase: 120, x: 34, y: 585 },
  { id: 'cana', order: 5, mapChapter: 1, name: 'Caná', subtitle: 'Primeiro milagre', startPhase: 121, endPhase: 150, x: 72, y: 500 },
  { id: 'cafarnaum', order: 6, mapChapter: 1, name: 'Cafarnaum', subtitle: 'Milagres e curas', startPhase: 151, endPhase: 180, x: 28, y: 415 },
  { id: 'galileia', order: 7, mapChapter: 1, name: 'Mar da Galileia', subtitle: 'A tempestade acalmada', startPhase: 181, endPhase: 210, x: 66, y: 330 },
  { id: 'samaria', order: 8, mapChapter: 1, name: 'Samaria', subtitle: 'Água da vida no poço', startPhase: 211, endPhase: 240, x: 32, y: 245 },
  { id: 'betania', order: 9, mapChapter: 1, name: 'Betânia', subtitle: 'Casa de Lázaro e Marta', startPhase: 241, endPhase: 270, x: 74, y: 160 },
  { id: 'jerusalem', order: 10, mapChapter: 1, name: 'Jerusalém', subtitle: 'Cruz e ressurreição', startPhase: 271, endPhase: 300, x: 46, y: 78 },

  // Mapa II — Viagens dos Apóstolos (Fases 301-600)
  { id: 'jope', order: 11, mapChapter: 2, name: 'Jope', subtitle: 'Visão de Pedro', startPhase: 301, endPhase: 330, x: 28, y: 840 },
  { id: 'damasco', order: 12, mapChapter: 2, name: 'Damasco', subtitle: 'Conversão de Saulo', startPhase: 331, endPhase: 360, x: 72, y: 755 },
  { id: 'antioquia', order: 13, mapChapter: 2, name: 'Antioquia', subtitle: 'Chamados de cristãos', startPhase: 361, endPhase: 390, x: 68, y: 670 },
  { id: 'chipre', order: 14, mapChapter: 2, name: 'Chipre', subtitle: 'Primeira viagem missionária', startPhase: 391, endPhase: 420, x: 42, y: 585 },
  { id: 'listra', order: 15, mapChapter: 2, name: 'Listra', subtitle: 'Fé e perseverança', startPhase: 421, endPhase: 450, x: 74, y: 500 },
  { id: 'filipos', order: 16, mapChapter: 2, name: 'Filipos', subtitle: 'Louvor na prisão', startPhase: 451, endPhase: 480, x: 26, y: 415 },
  { id: 'atenas', order: 17, mapChapter: 2, name: 'Atenas', subtitle: 'Discurso no Areópago', startPhase: 481, endPhase: 510, x: 66, y: 330 },
  { id: 'corinto', order: 18, mapChapter: 2, name: 'Corinto', subtitle: 'Igreja e cartas de amor', startPhase: 511, endPhase: 540, x: 34, y: 245 },
  { id: 'efeso', order: 19, mapChapter: 2, name: 'Éfeso', subtitle: 'Armadura de Deus', startPhase: 541, endPhase: 570, x: 74, y: 160 },
  { id: 'roma', order: 20, mapChapter: 2, name: 'Roma', subtitle: 'Testemunho até os confins', startPhase: 571, endPhase: 600, x: 38, y: 78 },

  // Mapa III — Patriarcas e Profetas (Fases 601-900+)
  { id: 'eden', order: 21, mapChapter: 3, name: 'Jardim do Éden', subtitle: 'Princípio da criação', startPhase: 601, endPhase: 630, x: 50, y: 840 },
  { id: 'ur', order: 22, mapChapter: 3, name: 'Ur dos Caldeus', subtitle: 'Chamado de Abraão', startPhase: 631, endPhase: 660, x: 72, y: 755 },
  { id: 'egito', order: 23, mapChapter: 3, name: 'Egito', subtitle: 'José governador e Êxodo', startPhase: 661, endPhase: 690, x: 28, y: 670 },
  { id: 'mar_vermelho', order: 24, mapChapter: 3, name: 'Mar Vermelho', subtitle: 'Águas abertas por Deus', startPhase: 691, endPhase: 720, x: 66, y: 585 },
  { id: 'sinai', order: 25, mapChapter: 3, name: 'Monte Sinai', subtitle: 'Os Dez Mandamentos', startPhase: 721, endPhase: 750, x: 32, y: 500 },
  { id: 'jerico', order: 26, mapChapter: 3, name: 'Jericó', subtitle: 'Muralhas que caíram', startPhase: 751, endPhase: 780, x: 74, y: 415 },
  { id: 'silo', order: 27, mapChapter: 3, name: 'Siló', subtitle: 'Chamado do jovem Samuel', startPhase: 781, endPhase: 810, x: 30, y: 330 },
  { id: 'hebrom', order: 28, mapChapter: 3, name: 'Hebrom', subtitle: 'Reinado de Davi', startPhase: 811, endPhase: 840, x: 68, y: 245 },
  { id: 'carmelo', order: 29, mapChapter: 3, name: 'Monte Carmelo', subtitle: 'Fogo do céu com Elias', startPhase: 841, endPhase: 870, x: 32, y: 160 },
  { id: 'babilonia', order: 30, mapChapter: 3, name: 'Babilônia', subtitle: 'Fidelidade de Daniel', startPhase: 871, endPhase: 920, x: 54, y: 78 },
];

export function getCityForPhase(fase: number): BiblicalCity {
  return (
    BIBLICAL_CITIES.find((c) => fase >= c.startPhase && fase <= c.endPhase) ??
    BIBLICAL_CITIES[BIBLICAL_CITIES.length - 1]
  );
}
