export type AppLocale = 'pt-BR' | 'en' | 'es' | 'fr';

export interface LocaleOption {
  locale: AppLocale;
  label: string;
  nativeName: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { locale: 'pt-BR', label: 'Português', nativeName: 'Português (Brasil)' },
  { locale: 'en', label: 'English', nativeName: 'English' },
  { locale: 'es', label: 'Español', nativeName: 'Español' },
  { locale: 'fr', label: 'Français', nativeName: 'Français' },
];

export function normalizeLocale(value?: string): AppLocale | null {
  if (!value) return null;
  const base = value.toLowerCase().replace('_', '-').split('-')[0];
  if (base === 'pt') return 'pt-BR';
  if (base === 'en') return 'en';
  if (base === 'es') return 'es';
  if (base === 'fr') return 'fr';
  return null;
}

export function getSystemLocale(): AppLocale | null {
  if (typeof navigator === 'undefined') return null;
  return normalizeLocale(navigator.language) ?? null;
}

const ptBR = {
  common: { close: 'Fechar', confirm: 'Confirmar', cancel: 'Cancelar', loading: 'Carregando...', home: 'Início', active: 'Ativa', inactive: 'Desligada', on: 'Ativo', off: 'Desligado', language: 'Idioma', theme: 'Tema Visual' },
  home: {
    appName: 'Bíblia: Desafio de Palavras', settings: 'Configurações', invincible: 'Invicto', phase: 'Fase Atual', accuracy: 'Precisão', streak: 'Sequência', points: 'pts', missingPoints: 'faltam {{points}} pts', maxRank: 'Patente Máxima!', playPhase: 'Jogar Fase {{phase}}', special: 'Especial (2x)', path: 'O Caminho', dailyChallenge: 'Desafio Diário', daysInRow: 'dia(s) seguido(s)', completedToday: 'Concluído hoje! Jogue uma rodada extra.', extraCoinsToday: 'Ganhe +{{coins}} moedas extras hoje.', extra: 'Extra', play: 'Jogar', gift: 'Presente', coins: 'Moedas', giftsUsed: 'Presentes diários esgotados por hoje', map: 'Mapa', ranks: 'Patentes', achievements: 'Conquistas', review: 'Revisão', plus900: '+900 Fases • 30 Cidades', mainMenu: 'Menu principal',
  },
  settings: {
    title: 'Configurações', visualTheme: 'Tema Visual', parchment: 'Pergaminho', night: 'Noturno', fontSize: 'Tamanho da Fonte', normal: 'Normal', large: 'Grande', extra: 'Extra', vibration: 'Vibração ao responder', sound: 'Efeitos sonoros', bibleTranslation: 'Tradução Base', backup: 'Backup do Progresso (Base64)', export: 'Exportar Código de Backup', copy: 'Copiar Código', paste: 'Cole aqui um código Base64 para restaurar...', import: 'Importar Backup', replayTutorial: 'Rever Tutorial Inicial', resetProgress: 'Zerar Progresso', resetConfirm: 'Tem certeza que deseja zerar todo o seu progresso?', backupGenerated: 'Código de backup gerado! Copie e guarde em um local seguro.', restored: 'Progresso restaurado com sucesso!', invalidCode: 'Código inválido. Verifique se copiou todo o texto.', resetDone: 'Progresso reiniciado.',
  },
  localeSelection: {
    title: 'Escolha seu idioma', subtitle: 'Seu idioma do dispositivo não é compatível. Selecione um idioma para continuar.', continue: 'Começar',
  },
  quiz: {
    loading: 'Carregando desafio bíblico...', phase: 'Fase {{phase}}', easy: 'Fácil', medium: 'Médio', hard: 'Difícil', reference: 'Referência', timeUp: 'Tempo esgotado!', special2x: 'Especial 2x', incorrectAnswer: 'Resposta incorreta!', chooseOption: 'Escolha uma opção para continuar:', tryAgain: 'Tentar Novamente', try: 'Tentar', nextPhase: 'Pular para Próxima Fase', nextPhaseButton: 'Próxima Fase', honorBonus: 'Bônus de Honra', doubleCoins: '2x Moedas', chestTitle: 'Baú de Sabedoria (Bloco de 25 Fases)!', chestReward: 'Você ganhou +{{coins}} moedas + 1 dica 50/50 pela sua precisão!', openChestDouble: 'Abrir Baú em Dobro', correct: 'Correto!', incorrect: 'Incorreto', points: 'pts', coins: 'moedas', promoted: 'Subiu para', demoted: 'Rebaixado para', invincibleSeal: 'Selo Invicto', step: 'Etapa {{step}} de 10', fiftyFifty: '50/50', skip: 'Pular', continueQuiz: 'Continuar',
  },
  map: {
    title: 'O Caminho', citiesCount: '{{completed}} de {{total}} cidades', continueHere: 'CONTINUAR AQUI', phases: 'Fases {{start}}–{{end}}', phasesShort: 'Fases', guideTitle: 'Como funciona O Caminho', guideVisited: 'Você explorou os 3 mapas: Jesus, Apóstolos e Profetas (30 cidades ao todo)!', guideLion: 'O leãozinho mostra em qual cidade você está agora; cada cidade tem 30 fases.', guideUnlocked: 'Toque em qualquer cidade desbloqueada para ver detalhes ou no botão dourado abaixo para jogar.', guideTab: 'Toque na aba "{{label}" acima para conhecer os 3 mapas.', playCurrent: 'Jogar fase atual', back: 'Voltar'
  },
  ranks: {
    title: 'Patentes (21 Niveis)', currentPoints: 'Sua pontuação atual: {{points}} pts.', protection: 'Ao subir de patente, você ganha 2 rodadas de proteção contra rebaixamento.', guideTitle: 'Como funcionam as Patentes', guide1: 'São 21 níveis bíblicos — de Ouvinte I até Guardião da Palavra.', guide2: 'Acertar perguntas soma pontos de patente; errar sem proteção pode reduzir pontos.', guide3: 'Ao subir de nível você ganha 2 rodadas de proteção e pode conquistar o selo Invicto.', current: 'Atual', invincible: 'Invicto',
    names: { listener: 'Ouvinte', wordApprentice: 'Aprendiz da Palavra', pilgrim: 'Peregrino', scribe: 'Escriba', counselor: 'Conselheiro', scriptureMaster: 'Mestre das Escrituras', wordGuardian: 'Guardião da Palavra' },
    visuals: { listener: 'Pergaminho simples (Bronze claro)', wordApprentice: 'Livro aberto (Bronze polido)', pilgrim: 'Cajado e sandálias (Prata)', scribe: 'Pena e rolo selado (Prata nobre)', counselor: 'Candelabro / Menorá (Ouro)', scriptureMaster: 'Escudo e coroa de louros (Platina/Safira)', wordGuardian: 'Coroa dourada radiante (Diamante/Ouro Real)' }
  },
  achievements: {
    title: 'Conquistas', guideTitle: 'Como funcionam as Conquistas', guide1: 'Complete metas especiais enquanto joga para desbloquear medalhas permanentes.', guide2: 'Cada conquista dá Moedas de Sabedoria como recompensa.', guide3: 'Após desbloquear, você pode tocar em Resgatar em Dobro para ganhar o dobro de moedas!', unlocked: 'Desbloqueada', coins: 'moedas', double: 'Resgatar em Dobro',
    firstStep: { title: 'Primeiro Passo', description: 'Completar a Fase 1.' }, unbeaten: { title: 'Imbatível', description: 'Acertar 15 perguntas seguidas sem errar.' }, gospels: { title: 'Conhecedor dos Evangelhos', description: 'Acertar 100 perguntas do Novo Testamento.' }, veteran: { title: 'Veterano', description: 'Chegar à Fase 500.' }, legend: { title: 'Lenda Bíblica', description: 'Alcançar a patente Guardião da Palavra.' }
  },
  review: {
    title: 'Revisão de Erros', guideTitle: 'Como funciona a Revisão', guide1: 'Sempre que você errar uma pergunta nas fases, ela é salva automaticamente aqui.', guide2: 'Quando acertar uma pergunta na Revisão, ela sai da lista e você fixa o conteúdo bíblico.', loading: 'Carregando perguntas...', empty: 'Você não tem erros pendentes para revisar! Continue avançando nas fases.', question: 'Pergunta {{current}} de {{total}}', next: 'Próxima Revisão', finish: 'Concluir Revisão', close: 'Fechar'
  },
};

const en = {
  common: { close: 'Close', confirm: 'Confirm', cancel: 'Cancel', loading: 'Loading...', home: 'Home', active: 'Active', inactive: 'Off', on: 'On', off: 'Off', language: 'Language', theme: 'Visual Theme' },
  home: { appName: 'Bible: Word Challenge', settings: 'Settings', invincible: 'Undefeated', phase: 'Current Phase', accuracy: 'Accuracy', streak: 'Streak', points: 'pts', missingPoints: '{{points}} pts remaining', maxRank: 'Maximum Rank!', playPhase: 'Play Phase {{phase}}', special: 'Special (2x)', path: 'The Journey', dailyChallenge: 'Daily Challenge', daysInRow: 'day(s) in a row', completedToday: 'Completed today! Play an extra round.', extraCoinsToday: 'Earn +{{coins}} extra coins today.', extra: 'Extra', play: 'Play', gift: 'Gift', coins: 'Coins', giftsUsed: 'Daily gifts used for today', map: 'Map', ranks: 'Ranks', achievements: 'Achievements', review: 'Review', plus900: '+900 Phases • 30 Cities', mainMenu: 'Main menu' },
  settings: { title: 'Settings', visualTheme: 'Visual Theme', parchment: 'Parchment', night: 'Night', fontSize: 'Font Size', normal: 'Normal', large: 'Large', extra: 'Extra', vibration: 'Haptic feedback', sound: 'Sound effects', bibleTranslation: 'Bible Translation', backup: 'Progress Backup (Base64)', export: 'Export Backup Code', copy: 'Copy Code', paste: 'Paste a Base64 code here...', import: 'Import Backup', replayTutorial: 'Replay Initial Tutorial', resetProgress: 'Reset Progress', resetConfirm: 'Are you sure you want to reset all your progress?', backupGenerated: 'Backup code generated! Copy and keep it in a safe place.', restored: 'Progress restored successfully!', invalidCode: 'Invalid code. Check that you copied the entire text.', resetDone: 'Progress reset.' },
  localeSelection: { title: 'Choose your language', subtitle: 'Your device language is not supported. Select a language to continue.', continue: 'Start' },
  quiz: { loading: 'Loading Bible challenge...', phase: 'Phase {{phase}}', easy: 'Easy', medium: 'Medium', hard: 'Hard', reference: 'Reference', timeUp: 'Time is up!', special2x: 'Special 2x', incorrectAnswer: 'Incorrect answer!', chooseOption: 'Choose an option to continue:', tryAgain: 'Try Again', try: 'Try', nextPhase: 'Skip to Next Phase', nextPhaseButton: 'Next Phase', honorBonus: 'Honor Bonus', doubleCoins: '2x Coins', chestTitle: 'Wisdom Chest (Block of 25 Phases)!', chestReward: 'You earned +{{coins}} coins + 1 hint 50/50 for your accuracy!', openChestDouble: 'Open Chest Double', correct: 'Correct!', incorrect: 'Incorrect', points: 'pts', coins: 'coins', promoted: 'Promoted to', demoted: 'Demoted to', invincibleSeal: 'Undefeated Badge', step: 'Step {{step}} of 10', fiftyFifty: '50/50', skip: 'Skip', continueQuiz: 'Continue' },
  map: {
    title: 'The Journey', citiesCount: '{{completed}} of {{total}} cities', continueHere: 'CONTINUE HERE', phases: 'Phases {{start}}–{{end}}', phasesShort: 'Phases', guideTitle: 'How The Journey Works', guideVisited: 'You have explored the 3 maps: Jesus, Apostles, and Prophets (30 cities in total)!', guideLion: 'The little lion shows which city you are in now; each city has 30 phases.', guideUnlocked: 'Tap on any unlocked city to see details or on the golden button below to play.', guideTab: 'Tap the "{{label}" tab above to explore the 3 maps.', playCurrent: 'Play current phase', back: 'Back'
  },
  ranks: {
    title: 'Ranks (21 Levels)', currentPoints: 'Your current score: {{points}} pts.', protection: 'When you rank up, you gain 2 rounds of protection against demotion.', guideTitle: 'How Ranks Work', guide1: 'There are 21 biblical levels — from Listener I to Guardian of the Word.', guide2: 'Correct answers add rank points; failing without protection may reduce points.', guide3: 'When you level up, you gain 2 rounds of protection and can earn the Undefeated seal.', current: 'Current', invincible: 'Undefeated',
    names: { listener: 'Listener', wordApprentice: 'Word Apprentice', pilgrim: 'Pilgrim', scribe: 'Scribe', counselor: 'Counselor', scriptureMaster: 'Master of the Scriptures', wordGuardian: 'Guardian of the Word' },
    visuals: { listener: 'Simple scroll (Light bronze)', wordApprentice: 'Open book (Polished bronze)', pilgrim: 'Staff and sandals (Silver)', escriba: 'Pen and sealed scroll (Noble silver)', conselheiro: 'Candelabrum / Menorah (Gold)', mestre: 'Shield and laurel crown (Platinum/Sapphire)', guardiao: 'Radiant golden crown (Diamond/Royal gold)' }
  },
  achievements: {
    title: 'Achievements', guideTitle: 'How Achievements Work', guide1: 'Complete special goals while playing to unlock permanent medals.', guide2: 'Each achievement awards Wisdom Coins as a reward.', guide3: 'After unlocking, you can tap on Double Redemption to earn double coins!', unlocked: 'Unlocked', coins: 'coins', double: 'Double Redemption',
    firstStep: { title: 'First Step', description: 'Complete Phase 1.' }, unbeaten: { title: 'Unbeatable', description: 'Answer 15 questions in a row without mistakes.' }, gospels: { title: 'Gospel Expert', description: 'Answer 100 questions from the New Testament correctly.' }, veteran: { title: 'Veteran', description: 'Reach Phase 500.' }, legend: { title: 'Biblical Legend', description: 'Reach the Guardian of the Word rank.' }
  },
  review: {
    title: 'Error Review', guideTitle: 'How Review Works', guide1: 'Whenever you miss a question in the phases, it is automatically saved here.', guide2: 'When you answer a question correctly in Review, it is removed from the list and you reinforce the biblical content.', loading: 'Loading questions...', empty: 'You have no pending errors to review! Keep progressing through the phases.', question: 'Question {{current}} of {{total}}', next: 'Next Review', finish: 'Finish Review', close: 'Close'
  },
};

const es = {
  common: { close: 'Cerrar', confirm: 'Confirmar', cancel: 'Cancelar', loading: 'Cargando...', home: 'Inicio', active: 'Activa', inactive: 'Desativada', on: 'Activo', off: 'Desligado', language: 'Idioma', theme: 'Tema Visual' },
  home: { appName: 'Biblia: Desafío de Palabras', settings: 'Configuración', invincible: 'Invicto', phase: 'Fase atual', accuracy: 'Precisión', streak: 'Racha', points: 'pts', missingPoints: 'faltan {{points}} pts', maxRank: '¡Rango máximo!', playPhase: 'Jugar fase {{phase}}', special: 'Especial (2x)', path: 'El Camino', dailyChallenge: 'Desafío Diário', daysInRow: 'día(s) seguidos', completedToday: '¡Completado hoje! Juega uma ronda extra.', extraCoinsToday: 'Gana +{{coins}} moedas extras hoy.', extra: 'Extra', play: 'Jugar', gift: 'Regalo', coins: 'Monedas', giftsUsed: 'Regalos diarios agotados por hoy', map: 'Mapa', ranks: 'Rangos', achievements: 'Logros', review: 'Repaso', plus900: '+900 Fases • 30 Ciudades', mainMenu: 'Menú principal' },
  settings: { title: 'Configuración', visualTheme: 'Tema Visual', parchment: 'Pergamino', night: 'Nocturno', fontSize: 'Tamaño de Fonte', normal: 'Normal', large: 'Grande', extra: 'Extra', vibration: 'Vibración al responder', sound: 'Efectos de sonido', bibleTranslation: 'Traducción Bíblica', backup: 'Copia de seguridad (Base64)', export: 'Exportar código de copia', copy: 'Copiar código', paste: 'Pegue aquí un código Base64...', import: 'Importar copia', replayTutorial: 'Repetir tutorial inicial', resetProgress: 'Reiniciar progreso', resetConfirm: '¿Seguro que quieres borrar todo tu progreso?', backupGenerated: '¡Código de copia generado! Guárdalo en un lugar seguro.', restored: '¡Progreso restaurado correctamente!', invalidCode: 'Código inválido. Comprueba que copiaste todo el texto.', resetDone: 'Progreso reiniciado.' },
  localeSelection: { title: 'Elige tu idioma', subtitle: 'El idioma de tu dispositivo no es compatible. Selecciona un idioma para continuar.', continue: 'Empezar' },
  quiz: { loading: 'Cargando desafío bíblico...', phase: 'Fase {{phase}}', easy: 'Fácil', medium: 'Medio', hard: 'Difícil', reference: 'Referencia', timeUp: '¡Tiempo agotado!', special2x: 'Especial 2x', incorrectAnswer: '¡Resposta incorrecta!', chooseOption: 'Elige una opción para continuar:', tryAgain: 'Intentar de nuevo', try: 'Intentar', nextPhase: 'Saltar a la siguiente fase', nextPhaseButton: 'Siguiente Fase', honorBonus: 'Bono de Honor', doubleCoins: '2x Monedas', chestTitle: 'Baúl de Sabiduría (Bloque de 25 Fases)!', chestReward: '¡Has ganado +{{coins}} monedas + 1 pista 50/50 por tu precisión!', openChestDouble: 'Abrir Baúl Doble', correct: '¡Correcto!', incorrect: 'Incorrecto', points: 'pts', coins: 'monedas', promoted: 'Ascendido a', demoted: 'Descendido a', invincibleSeal: 'Selo Invicto', step: 'Paso {{step}} de 10', fiftyFifty: '50/50', skip: 'Saltar', continueQuiz: 'Continuar' },
  map: {
    title: 'El Camino', citiesCount: '{{completed}} de {{total}} ciudades', continueHere: 'CONTINUAR AQUI', phases: 'Fases {{start}}–{{end}}', phasesShort: 'Fases', guideTitle: 'Cómo funciona El Camino', guideVisited: '¡Has explorado los 3 mapas: Jesús, Apóstoles y Profetas (30 ciudades en total)!', guideLion: 'El leoncito muestra en qué ciudad estás ahora; cada ciudad tiene 30 fases.', guideUnlocked: 'Toca em qualquer cidade desbloqueada para ver detalhes ou no botão dourado de baixo para jogar.', guideTab: 'Toca na aba "{{label}" acima para conhecer os 3 mapas.', playCurrent: 'Jugar fase atual', back: 'Volver'
  },
  ranks: {
    title: 'Rangos (21 Niveis)', currentPoints: 'Tu puntuación atual: {{points}} pts.', protection: 'Al subir de rango, ganas 2 rondas de proteção contra o descenso.', guideTitle: 'Cómo funcionan los Rangos', guide1: 'Hay 21 niveles bíblicos — de Oyente I a Guardián de la Palavra.', guide2: 'Responder corretamente soma pontos de rango; fallar sin protección puede reducir pontos.', guide3: 'Al subir de nivel, ganas 2 rondas de proteção e puedes obtener el sello de Invicto.', current: 'Actual', invincible: 'Invicto',
    names: { listener: 'Oyente', wordApprentice: 'Aprendiz de la Palabra', peregrino: 'Peregrino', escriba: 'Escriba', conselheiro: 'Consejero', mestre: 'Maestro de las Escrituras', guardiao: 'Guardián de la Palabra' },
    visuals: { listener: 'Pergaminho sencillo (Bronce claro)', wordApprentice: 'Libro aberto (Bronce pulido)', peregrino: 'Bastón e sandalias (Plata)', escriba: 'Pluma e pergamino sellado (Plata noble)', conselheiro: 'Candelabro / Menorá (Oro)', mestre: 'Escudo y corona de laureles (Platino/Zafiro)', guardiao: 'Corona dorada radiante (Diamante/Oro real)' }
  },
  achievements: {
    title: 'Logros', guideTitle: 'Cómo funcionan los Logros', guide1: 'Completa metas especiais enquanto jogas para desbloquear medalhas permanentes.', guide2: 'Cada logro otorga Monedas de Sabiduría como recompensa.', guide3: '¡Después de desbloquear, puedes tocar en Redención Doble para ganar el doble de monedas!', unlocked: 'Desbloqueado', coins: 'monedas', double: 'Redención Doble',
    firstStep: { title: 'Primer Paso', description: 'Completar la Fase 1.' }, unbeaten: { title: 'Invencible', description: 'Responder 15 perguntas seguidas sin fallar.' }, gospels: { title: 'Experto em Evangelios', description: 'Responder correctamente 100 perguntas del Nuevo Testamento.' }, veteran: { title: 'Veterano', description: 'Llegar a la Fase 500.' }, legend: { title: 'Leyenda Bíblica', description: 'Alcanzar el rango Guardián de la Palabra.' }
  },
  review: {
    title: 'Revisión de Errores', guideTitle: 'Cómo funciona la Revisión', guide1: 'Siempre que fallas uma pergunta nas fases, se guarda automáticamente aquí.', guide2: 'Cuando respondes correctamente a una pregunta en la Révision, se elimina de la lista e refuerzas el contenido bíblico.', loading: 'Cargando preguntas...', empty: '¡No tienes errores pendientes para revisar! Sigue avanzando en las fases.', question: 'Pregunta {{current}} de {{total}}', next: 'Próxima Revisión', finish: 'Concluir Revisão', close: 'Cerrar'
  },
};

const fr = {
  common: { close: 'Fermer', confirm: 'Confirmer', cancel: 'Annuler', loading: 'Chargement...', home: 'Accueil', active: 'Activé', inactive: 'Désactivé', on: 'Actif', off: 'Inactif', language: 'Langue', theme: 'Thème visuel' },
  home: { appName: 'Bible : Défi de Mots', settings: 'Paramètres', invincible: 'Invaincu', phase: 'Phase actuelle', accuracy: 'Précision', streak: 'Série', points: 'pts', missingPoints: 'il reste {{points}} pts', maxRank: 'Rang maximum !', playPhase: 'Jouer la phase {{phase}}', special: 'Spéciale (2x)', path: 'Le Chemin', dailyChallenge: 'Défi du jour', daysInRow: 'jour(s) de suite', completedToday: 'Terminé aujourd’hui ! Jouez une manche supplémentaire.', extraCoinsToday: 'Gagnez +{{coins}} pièces supplémentaires aujourd’hui.', extra: 'Extra', play: 'Jouer', gift: 'Cadeau', coins: 'Pièces', giftsUsed: 'Cadeaux du jour épuisés', map: 'Carte', ranks: 'Rangs', achievements: 'Succès', review: 'Révision', plus900: '+900 Phases • 30 Villes', mainMenu: 'Menu principal' },
  settings: { title: 'Paramètres', visualTheme: 'Thème visuel', parchment: 'Parchemin', night: 'Nuit', fontSize: 'Taille de police', normal: 'Normal', large: 'Grande', extra: 'Extra', vibration: 'Vibration après une réponse', sound: 'Effets sonores', bibleTranslation: 'Traduction biblique', backup: 'Sauvegarde de progression (Base64)', export: 'Exporter le code de sauvegarde', copy: 'Copier le code', paste: 'Collez ici un code Base64...', import: 'Importer la sauvegarde', replayTutorial: 'Revoir le tutoriel initial', resetProgress: 'Réinitialiser la progression', resetConfirm: 'Voulez-vous vraiment effacer toute votre progression ?', backupGenerated: 'Code de sauvegarde généré ! Copiez-le et conservez-le en lieu sûr.', restored: 'Progression restaurée avec succès !', invalidCode: 'Code invalide. Vérifiez que vous avez copié tout le texte.', resetDone: 'Progression réinitialisée.' },
  localeSelection: { title: 'Choisissez votre langue', subtitle: 'La langue de votre appareil n’est pas prise en charge. Sélectionnez une langue pour continuer.', continue: 'Commencer' },
  quiz: { loading: 'Chargement du défi biblique...', phase: 'Phase {{phase}}', easy: 'Facile', medium: 'Moyen', hard: 'Difficile', reference: 'Référence', timeUp: 'Temps écoulé !', special2x: 'Spéciale 2x', incorrectAnswer: 'Réponse incorrecte !', chooseOption: 'Choisissez une option pour continuer :', tryAgain: 'Réessayer', try: 'Essayer', nextPhase: 'Passer à la phase suivante', nextPhaseButton: 'Phase Suivante', honorBonus: 'Bonus d\'Honneur', doubleCoins: '2x Pièces', chestTitle: 'Coffre de Sagesse (Bloc de 25 Phases) !', chestReward: 'Vous avez gagné +{{coins}} pièces + 1 indice 50/50 pour votre précision !', openChestDouble: 'Ouvrir Coffre Double', correct: 'Correct !', incorrect: 'Incorrect', points: 'pts', coins: 'pièces', promoted: 'Promu au rang', demoted: 'Rétrogradé au rang', invincibleSeal: 'Badge Invaincu', step: 'Étape {{step}} sur 10', fiftyFifty: '50/50', skip: 'Passer', continueQuiz: 'Continuer' },
  map: {
    title: 'Le Chemin', citiesCount: '{{completed}} de {{total}} villes', continueHere: 'CONTINUER ICI', phases: 'Phases {{start}}–{{end}}', phasesShort: 'Phases', guideTitle: 'Comment fonctionne Le Chemin', guideVisited: 'Vous avez exploré les 3 cartes : Jésus, Apôtres et Prophètes (30 villes au total) !', guideLion: 'Le petit lion montre dans quelle ville vous vous trouvez maintenant ; chaque ville a 30 phases.', guideUnlocked: 'Appuyez sur n’importe quelle ville déverrouillée pour voir les détails ou sur le bouton doré ci-dessous pour jouer.', guideTab: 'Appuyez sur l’onglet "{{label}" ci-dessus pour explorer les 3 cartes.', playCurrent: 'Jouer la phase actuelle', back: 'Retour'
  },
  ranks: {
    title: 'Rangs (21 Niveaux)', currentPoints: 'Votre score actuel : {{points}} pts.', protection: 'Lorsque vous montez en grade, vous gagnez 2 tours de protection contre la rétrogradation.', guideTitle: 'Comment fonctionnent les Rangs', guide1: 'Il y a 21 niveaux bibliques — du Lecteur I au Gardien de la Parole.', guide2: 'Les réponses correctes ajoutent des points de rang ; échouer sans protection peut réduire des points.', guide3: 'Lorsque vous montez de niveau, vous gagnez 2 tours de protection et pouvez obtenir le sceau Invaincu.', current: 'Actuel', invincible: 'Invaincu',
    names: { listener: 'Auditeur', wordApprentice: 'Apprenti de la Parole', peregrino: 'Pèlerin', escriba: 'Scribe', conselheiro: 'Conseiller', mestre: 'Maître des Écritures', guardiao: 'Gardien de la Parole' },
    visuals: { listener: 'Simple parchemin (Bronze clair)', wordApprentice: 'Livre ouvert (Bronze poli)', peregrino: 'Bâton et sandales (Argent)', escriba: 'Plume et rouleau scellé (Argent noble)', conselheiro: 'Candélabre / Menorah (Or)', mestre: 'Bouclier et couronne de lauriers (Platine/Saphir)', guardiao: 'Couronne dorée rayonnante (Diamant/Or royal)' }
  },
  achievements: {
    title: 'Succès', guideTitle: 'Comment fonctionnent les Succès', guide1: 'Complétez des objectifs spéciaux pendant le jeu pour débloquer des médailles permanentes.', guide2: 'Chaque succès rapporte des Pièces de Sagesse en récompense.', guide3: 'Après déblocage, vous pouvez appuyer sur Double Redemption pour gagner le double de pièces !', unlocked: 'Débloqué', coins: 'pièces', double: 'Double Redemption',
    firstStep: { title: 'Premier Pas', description: 'Terminer la Phase 1.' }, imbativel: { title: 'Invincible', description: 'Répondre correctement à 15 questions d’affilée.' }, conhecedor_evangelhos: { title: 'Connaisseur des Évangiles', description: 'Répondre correctement à 100 questions du Nouveau Testament.' }, veterano: { title: 'Vétéran', description: 'Atteindre la Phase 500.' }, lenda_biblica: { title: 'Légende Biblique', description: 'Atteindre le rang Gardien de la Parole.' },
  },
  review: {
    title: 'Révision des Erreurs', guideTitle: 'Comment fonctionne la Révision', guide1: 'Chaque fois que vous vous trompez à une question dans les phases, elle est automatiquement enregistrée ici.', guide2: 'Lorsque vous répondez correctement à une question dans la Révision, elle est retirée de la liste et vous renforcez le contenu biblique.', loading: 'Chargement des questions...', empty: 'Vous n’avez pas d’erreurs en attente de révision ! Continuez à progresser dans les phases.', question: 'Question {{current}} sur {{total}}', next: 'Prochaine Révision', finish: 'Terminer la Révision', close: 'Fermer'
  },
};

const dictionaries = { 'pt-BR': ptBR, en, es, fr };

export function getMapChapterLabel(locale: AppLocale, chapterId: 1 | 2 | 3): string {
  const labels: Record<AppLocale, Record<1 | 2 | 3, string>> = {
    'pt-BR': { 1: 'Jesus', 2: 'Apóstolos', 3: 'Profetas' },
    en: { 1: 'Jesus', 2: 'Apostles', 3: 'Prophets' },
    es: { 1: 'Jesús', 2: 'Apóstoles', 3: 'Profetas' },
    fr: { 1: 'Jésus', 2: 'Apôtres', 3: 'Prophètes' },
  };
  return labels[locale][chapterId];
}

export function getMapChapterTitle(locale: AppLocale, chapterId: 1 | 2 | 3): string {
  const titles: Record<AppLocale, Record<1 | 2 | 3, string>> = {
    'pt-BR': { 1: 'Caminhos de Jesus', 2: 'Viagens dos Apóstolos', 3: 'Patriarcas e Profetas' },
    en: { 1: 'Paths of Jesus', 2: 'Journeys of the Apostles', 3: 'Patriarchs and Prophets' },
    es: { 1: 'Caminos de Jesús', 2: 'Viajes de los Apóstoles', 3: 'Patriarcas y Profetas' },
    fr: { 1: 'Chemins de Jésus', 2: 'Voyages des Apôtres', 3: 'Patriarches et Prophètes' },
  };
  return titles[locale][chapterId];
}

export function getRankTitle(locale: AppLocale, rankId: string, division: 'I' | 'II' | 'III'): string {
  const rankNames: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { ouvinte: 'Ouvinte', aprendiz: 'Aprendiz da Palavra', peregrino: 'Peregrino', escriba: 'Escriba', conselheiro: 'Conselheiro', mestre: 'Mestre das Escrituras', guardiao: 'Guardião da Palavra' },
    en: { ouvinte: 'Listener', aprendiz: 'Word Apprentice', peregrino: 'Pilgrim', escriba: 'Scribe', conselheiro: 'Counselor', mestre: 'Master of the Scriptures', guardiao: 'Guardian of the Word' },
    es: { ouvinte: 'Oyente', aprendiz: 'Aprendiz de la Palavra', peregrino: 'Peregrino', escriba: 'Escriba', conselheiro: 'Consejero', mestre: 'Maestro de las Escrituras', guardiao: 'Guardián de la Palabra' },
    fr: { ouvinte: 'Auditeur', aprendiz: 'Apprenti de la Parole', peregrino: 'Pèlerin', escriba: 'Scribe', conselheiro: 'Conseiller', mestre: 'Maître des Écritures', guardiao: 'Gardien de la Parole' },
  };
  const base = rankId.replace(/_[123]$/, '');
  return `${rankNames[locale][base] ?? rankId} ${division}`;
}

export function getAchievementText(locale: AppLocale, achievementId: string): { title: string; description: string } {
  const data: Record<AppLocale, Record<string, { title: string; description: string }>> = {
    'pt-BR': {
      primeiro_passo: { title: 'Primeiro Passo', description: 'Completar a Fase 1.' }, imbativel: { title: 'Imbatível', description: 'Acertar 15 perguntas seguidas sem errar.' }, conhecedor_evangelhos: { title: 'Conhecedor dos Evangelhos', description: 'Acertar 100 perguntas do Novo Testamento.' }, veterano: { title: 'Veterano', description: 'Chegar à Fase 500.' }, lenda_biblica: { title: 'Lenda Bíblica', description: 'Alcançar a patente Guardião da Palavra.' },
    },
    en: {
      primeiro_passo: { title: 'First Step', description: 'Complete Phase 1.' }, imbativel: { title: 'Unbeatable', description: 'Answer 15 questions in a row without mistakes.' }, conhecedor_evangelhos: { title: 'Gospel Expert', description: 'Answer 100 questions from the New Testamento correctly.' }, veterano: { title: 'Veteran', description: 'Reach Phase 500.' }, lenda_biblica: { title: 'Biblical Legend', description: 'Reach the Guardian of the Word rank.' },
    },
    es: {
      primeiro_passo: { title: 'Primer Paso', description: 'Completar la Fase 1.' }, imbativel: { title: 'Invencible', description: 'Responder 15 perguntas seguidas sin fallar.' }, conhecedor_evangelhos: { title: 'Experto em Evangelios', description: 'Responder correctamente 100 perguntas del Nuevo Testamento.' }, veteran: { title: 'Veterano', description: 'Llegar a la Fase 500.' }, lenda_biblica: { title: 'Leyenda Bíblica', description: 'Alcanzar el rango Guardián de la Palabra.' },
    },
    fr: {
      primeiro_passo: { title: 'Premier Pas', description: 'Terminer la Phase 1.' }, imbativel: { title: 'Invincible', description: 'Répondre correctement à 15 questions d’affilée.' }, conhecedor_evangelhos: { title: 'Connaisseur des Évangiles', description: 'Répondre correctement à 100 questions du Nouveau Testament.' }, veterano: { title: 'Vétéran', description: 'Atteindre la Phase 500.' }, lenda_biblica: { title: 'Légende Biblique', description: 'Atteindre le rang Gardien de la Parole.' },
    },
  };
  return data[locale][achievementId] ?? data['pt-BR'][achievementId];
}

export function getOnboardingText(locale: AppLocale, stepId: string): { title: string; description: string } {
  const data: Record<AppLocale, Record<string, { title: string; description: string }>> = {
    'pt-BR': {
      welcome: { title: 'Bem-vindo ao Desafio!', description: 'Explore mais de 900 fases offline sobre a Bíblia. Vamos fazer um tour rápido de como tudo funciona.' },
      rank: { title: 'Patentes e Progresso', description: 'Cada acerto soma pontos para subir pelas 21 patentes — de Ouvinte I até Guardião da Palavra — e ganhar o selo Invicto.' },
      play: { title: 'Jogar Fase e Ajudas', description: 'Toque aqui para iniciar. No quiz você pode usar ajudas (50/50, Referência e Pular) e encarar fases especiais 2x a cada 5 níveis.' },
      map: { title: 'O Caminho (Mapa)', description: 'Acompanhe sua jornada por 30 cidades bíblicas divididas em 3 mapas: Jesus, Apóstolos e Profetas.' },
      daily: { title: 'Moedas, Desafio e Presentes', description: 'Use Moedas de Sabedoria para pedir ajudas. Ganhe moedas extras todo dia no Desafio Diário e no botão de Presente logo abaixo.' },
      'dock-map': { title: '1/4 • Toque em Mapa', description: 'Agora toque no botão Mapa indicado pela seta abaixo para conhecer sua jornada pelas cidades bíblicas.' },
      'dock-ranks': { title: '2/4 • Toque em Patentes', description: 'Toque em Patentes abaixo para ver todos os 21 níveis e como funciona a proteção contra rebaixamento.' },
      'dock-achievements': { title: '3/4 • Toque em Conquistas', description: 'Toque em Conquistas abaixo para conferir as medalhas e recompensas extras em moedas.' },
      'dock-review': { title: '4/4 • Toque em Revisão', description: 'Por último, toque em Revisão abaixo para ver onde ficam salvas as perguntas que você precisar praticar.' },
      'go-play': { title: 'Hora de Jogar!', description: 'Toque no botão Jogar Fase 1 acima para começar sua primeira fase e conhecer as ajudas do quiz!' },
    },
    en: {
      welcome: { title: 'Welcome to the Challenge!', description: 'Explore more than 900 offline Bible phases. Let’s take a quick tour of how everything works.' }, rank: { title: 'Ranks and Progress', description: 'Each correct answer earns rank points across 21 ranks — from Listener I to Guardian of the Word — and the Undefeated seal.' }, play: { title: 'Play Phase and Help', description: 'Tap here to start. In the quiz, use 50/50, Reference, and Skip, and take on 2x special phases every 5 levels.' }, map: { title: 'The Journey (Map)', description: 'Follow your journey through 30 biblical cities divided into 3 maps: Jesus, Apostles, and Prophets.' }, daily: { title: 'Coins, Daily Challenge, and Gifts', description: 'Use Wisdom Coins for help. Earn extra coins every day in the Daily Challenge and through the Gift button below.' }, 'dock-map': { title: '1/4 • Tap Map', description: 'Tap the Map button indicated by the arrow below to explore your journey through biblical cities.' }, 'dock-ranks': { title: '2/4 • Tap Ranks', description: 'Tap Ranks below to see all 21 levels and learn how demotion protection works.' }, 'dock-achievements': { title: '3/4 • Tap Achievements', description: 'Tap Achievements below to view medals and extra coin rewards.' }, 'dock-review': { title: '4/4 • Tap Review', description: 'Finally, tap Review below to find the questions saved for practice.' }, 'go-play': { title: 'Time to Play!', description: 'Tap the Play Phase 1 button above to start your first phase and discover the quiz helps!' },
    },
    es: {
      welcome: { title: '¡Bienvenido al Desafío!', description: 'Explora más de 900 fases bíblicas sin conexión. Hagamos un recorrido rápido por cómo funciona todo.' }, rank: { title: 'Rangos y Progreso', description: 'Cada acierto suma puntos para subir por 21 rangos — de Oyente I a Guardián de la Palavra — e ganhar o selo Invicto.' }, play: { title: 'Jugar Fase y Ayudas', description: 'Toca aquí para empezar. En el cuestionario puedes usar 50/50, Referencia y Saltar, además de fases especiales 2x cada 5 niveles.' }, map: { title: 'El Camino (Mapa)', description: 'Sigue tu viaje por 30 ciudades bíblicas divididas en 3 mapas: Jesús, Apóstoles y Profetas.' }, daily: { title: 'Monedas, Desafío y Regalos', description: 'Usa Monedas de Sabiduría para pedir ayudas. Gana monedas extra cada día en el Desafío Diario y con el botón Regalo.' }, 'dock-map': { title: '1/4 • Toca Mapa', description: 'Toca el botón Mapa indicado por la flecha de abajo para conocer tu recorrido por las ciudades bíblicas.' }, 'dock-ranks': { title: '2/4 • Toca Rangos', description: 'Toca Rangos abajo para ver los 21 niveles y cómo funciona la protección contra el descenso.' }, 'dock-achievements': { title: '3/4 • Toca Logros', description: 'Toca Logros abajo para ver las medallas y recompensas adicionales de monedas.' }, 'dock-review': { title: '4/4 • Toca Repaso', description: 'Por último, toca Repaso abajo para ver las preguntas guardadas para practicar.' }, 'go-play': { title: '¡Hora de Jugar!', description: '¡Toca el botón Jugar Fase 1 arriba para comenzar tu primera fase e conhecer as ajudas!' },
    },
    fr: {
      welcome: { title: 'Bienvenue dans le Défi !', description: 'Explorez plus de 900 phases bibliques hors ligne. Faisons une visite rapide du fonctionnement.' }, rank: { title: 'Rangs et Progression', description: 'Chaque bonne réponse rapporte des points de rang parmi 21 rangs — du Lecteur I au Gardien de la Parole — et le sceau Invaincu.' }, play: { title: 'Jouer une Phase et Aides', description: 'Touchez ici pour commencer. Dans le quiz, utilisez 50/50, Référence et Passer, puis affrontez les phases spéciales 2x tous les 5 niveaux.' }, map: { title: 'Le Chemin (Carte)', description: 'Suivez votre voyage à travers 30 villes bibliques réparties sur 3 cartes : Jésus, Apôtres et Prophètes.' }, daily: { title: 'Pièces, Défi et Cadeaux', description: 'Utilisez les Pièces de Sagesse pour obtenir des aides. Gagnez des pièces chaque jour dans le Défi du Jour et avec le bouton Cadeau.' }, 'dock-map': { title: '1/4 • Touchez Carte', description: 'Touchez le bouton Carte indiqué par la flèche ci-dessous pour découvrir les villes bibliques.' }, 'dock-ranks': { title: '2/4 • Touchez Rangs', description: 'Touchez Rangs ci-dessous pour voir les 21 niveaux et comprendre la protection contre la rétrogradation.' }, 'dock-achievements': { title: '3/4 • Touchez Succès', description: 'Touchez Succès ci-dessous pour consulter les médailles et récompenses supplémentaires.' }, 'dock-review': { title: '4/4 • Touchez Révision', description: 'Enfin, touchez Révision ci-dessous pour trouver les questions enregistrées à pratiquer.' }, 'go-play': { title: 'À Vous de Jouer !', description: 'Touchez le bouton Jouer la Phase 1 ci-dessus pour commencer et découvrir les aides du quiz !' },
    },
  };
  return data[locale][stepId] ?? data['pt-BR'][stepId];
}

export function getQuizTutorialText(locale: AppLocale, stepId: string): { title: string; description: string } {
  const data: Record<AppLocale, Record<string, { title: string; description: string }>> = {
    'pt-BR': { question: { title: 'Pergunta e Alternativas', description: 'Leia o desafio bíblico com calma e toque em uma das alternativas (A, B, C ou D) logo abaixo para responder.' }, powerups: { title: 'Como usar as Ajudas', description: 'Se ficar em dúvida, use uma das 3 ajudas na barra abaixo:' }, ready: { title: 'Tudo pronto na Fase 1!', description: 'Cada acerto soma pontos para subir de patente e rende Moedas de Sabedoria. Boa jornada!' } },
    en: { question: { title: 'Question and Answers', description: 'Read the Bible challenge carefully and tap one of the answer choices (A, B, C or D) below.' }, powerups: { title: 'How to Use Help', description: 'If unsure, use one of the 3 helps in the bar below:' }, ready: { title: 'Ready for Phase 1!', description: 'Every correct answer adds rank points and earns Wisdom Coins. Good journey!' } },
    es: { question: { title: 'Pregunta y Alternativas', description: 'Lee el desafío bíblico con calma y toca una de las alternativas (A, B, C o D) debajo para responder.' }, powerups: { title: 'Cómo usar las Ayudas', description: 'Si tienes dudas, usa una de las 3 ayudas de la barra inferior:' }, ready: { title: '¡Todo listo para la Fase 1!', description: 'Cada acierto suma puntos de rango y otorga Monedas de Sabiduría. ¡Buen viaje!' } },
    fr: { question: { title: 'Question et Réponses', description: 'Lisez tranquillement le défi biblique et touchez l’une des réponses (A, B, C ou D) ci-dessous.' }, powerups: { title: 'Comment utiliser les Aides', description: 'En cas de doute, utilisez l’une des 3 aides dans la barre ci-dessous :' }, ready: { title: 'Tout prêt pour la Phase 1 !', description: 'Chaque bonne réponse rapporte des points de rang et des Pièces de Sagesse. Bon voyage !' } },
  };
  return data[locale][stepId] ?? data['pt-BR'][stepId];
}

export function getDailyChallengeText(locale: AppLocale, key: 'title' | 'streak' | 'completedTitle' | 'completedDescription' | 'extraRound' | 'doubleReward' | 'backHome' | 'close'): string {
  const data: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { title:'Desafio Diário', streak:'Sequência', completedTitle:'Você já concluiu o Desafio de Hoje!', completedDescription:'Volte amanhã para manter sua sequência de dias ou jogue uma rodada extra agora.', extraRound:'Jogar Rodada Extra', doubleReward:'Dobrar Recompensa', backHome:'Voltar ao Início', close:'Fechar' },
    en: { title:'Daily Challenge', streak:'Streak', completedTitle:'You already completed Today’s Challenge!', completedDescription:'Come back tomorrow to keep your streak or play an extra round now.', extraRound:'Play Extra Round', doubleReward:'Double Reward', backHome:'Back to Home', close:'Close' },
    es: { title:'Desafío Diario', streak:'Racha', completedTitle:'¡Ya completaste el Desafío de Hoy!', completedDescription:'Vuelve mañana para mantener tu racha o juega una ronda extra ahora.', extraRound:'Jugar Ronda Extra', doubleReward:'Duplicar Recompensa', backHome:'Volver al Inicio', close:'Cerrar' },
    fr: { title:'Défi du Jour', streak:'Série', completedTitle:'Vous avez déjà terminé le Défi du Jour !', completedDescription:'Revenez demain pour conserver votre série ou jouez une manche supplémentaire maintenant.', extraRound:'Jouer une Manche Extra', doubleReward:'Double Récompense', backHome:'Retour à l’Accueil', close:'Fermer' },
  };
  return data[locale][key] ?? data['pt-BR'][key];
}

export function getGuideText(locale: AppLocale, key: 'quickGuide' | 'understood'): string {
  const data: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { quickGuide:'Guia Rápido', understood:'Entendi!' }, en: { quickGuide:'Quick Guide', understood:'Got it!' }, es: { quickGuide:'Guía Rápida', understood:'¡Entendido!' }, fr: { quickGuide:'Guide Rapide', understood:'Compris !' },
  };
  return data[locale][key] ?? data['pt-BR'][key];
}

type DeepKeys = string;

export function t(locale: AppLocale, key: DeepKeys, vars?: Record<string, string | number>): string {
  const parts = key.split('.');
  let value: unknown = dictionaries[locale] ?? dictionaries['pt-BR'];
  for (const part of parts) value = (value as Record<string, unknown>)?.[part];
  if (typeof value !== 'string') {
    value = dictionaries['pt-BR'] as unknown;
    for (const part of parts) value = (value as Record<string, unknown>)?.[part];
  }
  let text = typeof value === 'string' ? value : key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      text = text.split(`{{${name}}}`).join(String(replacement));
    }
  }
  return text;
}

export function getRankVisual(locale: AppLocale, rankId: string): string {
  const base = rankId.replace(/_[123]$/, '');
  const visuals: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { ouvinte: 'Pergaminho simples (Bronze claro)', aprendiz: 'Livro aberto (Bronze polido)', peregrino: 'Cajado e sandálias (Prata)', escriba: 'Pena e rolo selado (Prata nobre)', conselheiro: 'Candelabro / Menorá (Ouro)', mestre: 'Escudo e coroa de louros (Platina/Safira)', guardiao: 'Coroa dourada radiante (Diamante/Ouro Real)' },
    en: { ouvinte: 'Simple scroll (Light bronze)', aprendiz: 'Open book (Polished bronze)', peregrino: 'Staff and sandals (Silver)', escriba: 'Pen and sealed scroll (Noble silver)', conselheiro: 'Candelabrum / Menorah (Gold)', mestre: 'Shield and laurel crown (Platinum/Sapphire)', guardiao: 'Radiant golden crown (Diamond/Royal gold)' },
    es: { ouvinte: 'Pergamino sencillo (Bronce claro)', aprendiz: 'Libro aberto (Bronce pulido)', peregrino: 'Bastón e sandálias (Plata)', escriba: 'Pluma e pergamino sellado (Plata noble)', conselheiro: 'Candelabro / Menorá (Oro)', mestre: 'Escudo y corona de laureles (Platino/Zafiro)', guardiao: 'Corona dorada radiante (Diamante/Oro real)' },
    fr: { ouvinte: 'Simple parchemin (Bronze clair)', aprendiz: 'Livre ouvert (Bronze poli)', peregrino: 'Bâton et sandales (Argent)', escriba: 'Plume et rouleau scellé (Argent noble)', conselheiro: 'Candélabre / Menorah (Or)', mestre: 'Bouclier et couronne de lauriers (Platine/Saphir)', guardiao: 'Couronne dorée rayonnante (Diamant/Or royal)' },
  };
  return visuals[locale][base] ?? base;
}

export function getLocalizedCityName(locale: AppLocale, cityId: string): string {
  const names: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { belem:'Belém',nazare:'Nazaré',jordao:'Rio Jordão',deserto:'Deserto da Judeia',cana:'Caná',cafarnaum:'Cafarnaum',galileia:'Mar da Galileia',samaria:'Samaria',betania:'Betânia',jerusalem:'Jerusalém',jope:'Jope',damasco:'Damasco',antioquia:'Antioquia',chipre:'Chipre',listra:'Listra',filipos:'Filipos',atenas:'Atenas',corinto:'Corinto',efeso:'Éfeso',roma:'Roma',eden:'Jardim do Éden',ur:'Ur dos Caldeus',egito:'Egito',mar_vermelho:'Mar Vermelho',sinai:'Monte Sinai',jerico:'Jericó',silo:'Siló',hebrom:'Hebrom',carmelo:'Monte Carmelo',babilonia:'Babilônia' },
    en: { belem:'Bethlehem',nazare:'Nazareth',jordao:'Jordan River',deserto:'Judean Desert',cana:'Cana',cafarnaum:'Capernaum',galileia:'Sea of Galilee',samaria:'Samaria',betania:'Bethany',jerusalem:'Jerusalem',jope:'Joppa',damasco:'Damascus',antioquia:'Antioch',chipre:'Cyprus',listra:'Lystra',filipos:'Philippi',atenas:'Athens',corinto:'Corinth',efeso:'Ephesus',roma:'Rome',eden:'Garden of Eden',ur:'Ur of the Chaldeans',egito:'Egypt',mar_vermelho:'Red Sea',sinai:'Mount Sinai',jerico:'Jericho',silo:'Shiloh',hebrom:'Hebron',carmelo:'Mount Carmel',babilonia:'Babylon' },
    es: { belem:'Belén',nazare:'Nazaret',jordao:'Río Jordán',deserto:'Desierto de Judea',cana:'Caná',cafarnaum:'Cafarnaúm',galileia:'Mar de Galilea',samaria:'Samaria',betania:'Betania',jerusalem:'Jerusalén',jope:'Jope',damasco:'Damasco',antioquia:'Antioquía',chipre:'Chipre',listra:'Listra',filipos:'Filipos',atenas:'Atenas',corinto:'Corinto',efeso:'Éfeso',roma:'Roma',eden:'Jardín del Edén',ur:'Ur de los Caldeos',egito:'Egipto',mar_vermelho:'Mar Rojo',sinai:'Monte Sinaí',jerico:'Jericó',silo:'Siló',hebrom:'Hebrón',carmelo:'Monte Carmelo',babilonia:'Babilonia' },
    fr: { belem:'Bethléem',nazare:'Nazareth',jordao:'Jourdain',deserto:'Désert de Judée',cana:'Cana',cafarnaum:'Capharnaüm',galileia:'Mer de Galilée',samaria:'Samarie',betania:'Béthanie',jerusalem:'Jérusalem',jope:'Jaffa',damasco:'Damas',antioquia:'Antioche',chipre:'Chypre',listra:'Lystre',filipos:'Philippes',atenas:'Athènes',corinto:'Corinthe',efeso:'Éphèse',roma:'Rome',eden:'Jardin d’Éden',ur:'Ur des Chaldéens',egito:'Égypte',mar_vermelho:'Mer Rouge',sinai:'Mont Sinaï',jerico:'Jéricho',silo:'Silo',hebrom:'Hebron',carmelo:'Mont Carmel',babilonia:'Babylone' },
  };
  return names[locale][cityId] ?? cityId;
}

export function getLocalizedCitySubtitle(locale: AppLocale, cityId: string): string {
  const subtitles: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { belem:'Nascimento de Jesus',nazare:'Infância e sinagoga',jordao:'Batismo por João',deserto:'40 dias de vitória',cana:'Primeiro milagre',cafarnaum:'Milagres e curas',galileia:'A tempestade acalmada',samaria:'Água da vida no poço',betania:'Casa de Lázaro e Marta',jerusalem:'Cruz e ressurreição',jope:'Visão de Pedro',damasco:'Conversão de Saulo',antioquia:'Chamados de cristãos',chipre:'Primeira viagem missionária',listra:'Fé e perseverança',filipos:'Louvor na prisão',atenas:'Discurso no Areópago',corinto:'Igreja e cartas de amor',efeso:'Armadura de Deus',roma:'Testemunho até os confins',eden:'Princípio da criação',ur:'Chamado de Abraão',egito:'José governador e Êxodo',mar_vermelho:'Águas abertas por Deus',sinai:'Os Dez Mandamentos',jerico:'Muralhas que caíram',silo:'Chamado do jovem Samuel',hebrom:'Reinado de Davi',carmelo:'Fogo do céu com Elias',babilonia:'Fidelidade de Daniel' },
    en: { belem:'Birth of Jesus',nazare:'Childhood and synagogue',jordao:'Baptism by John',deserto:'40 days of victory',cana:'First miracle',cafarnaum:'Miracles and healing',galileia:'The storm calmed',samaria:'Living water at the well',betania:'Home of Lazarus and Martha',jerusalem:'Cross and resurrection',jope:'Peter’s vision',damasco:'Conversion of Saul',antioquia:'Called Christians',chipre:'First missionary journey',listra:'Faith and perseverance',filipos:'Praise in prison',atenas:'Speech at the Areopagus',corinto:'Church and letters of love',efeso:'Armor of God',roma:'Witness to the ends',eden:'Beginning of creation',ur:'Abraham’s calling',egito:'Joseph, governor and Exodus',mar_vermelho:'Waters parted by God',sinai:'The Ten Commandments',jerico:'Walls that fell',silo:'Samuel’s calling',hebrom:'David’s reign',carmelo:'Fire from heaven with Elijah',babilonia:'Daniel’s faithfulness' },
    es: { belem:'Nacimiento de Jesús',nazare:'Infancia y sinagoga',jordao:'Bautismo por Juan',deserto:'40 días de victoria',cana:'Primer milagro',cafarnaum:'Cafarnaúm',galileia:'La tormenta calmada',samaria:'Agua de vida en el pozo',betania:'Casa de Lázaro y Marta',jerusalem:'Cruz y resurrección',jope:'Jope',damasco:'Damasco',antioquia:'Cristianos llamados así',chipre:'Primer viaje misionero',listra:'Fé e perseverança',filipos:'Alabanza en prisión',atenas:'Discurso en el Areópago',corinto:'Iglesia y cartas de amor',efeso:'Armadura de Dios',roma:'Testimonio hasta los confines',eden:'Principio de la creación',ur:'Llamado de Abraão',egito:'José governador e Éxodo',mar_vermelho:'Aguas abertas por Deus',sinai:'Los Diez Mandamientos',jerico:'Murallas que cayeron',silo:'Llamado del joven Samuel',hebrom:'Reinado de David',carmelo:'Fuego del cielo con Elías',babilonia:'Fidelidade de Daniel' },
    fr: { belem:'Naissance de Jésus',nazare:'Enfance et synagogue',jordao:'Baptême par Jean',deserto:'40 jours de victoire',cana:'Premier miracle',cafarnaum:'Miracles et guérisons',galileia:'La tempête apaisée',samaria:'Eau vive au puits',betania:'Maison de Lazare et Marthe',jerusalem:'Jérusalem',jope:'Jaffa',damasco:'Damas',antioquia:'Antioche',chipre:'Chypre',listra:'Lystre',filipos:'Philippes',atenas:'Athènes',corinto:'Corinthe',efeso:'Éphèse',roma:'Rome',eden:'Jardin d’Éden',ur:'Ur des Chaldéens',egito:'Égypte',mar_vermelho:'Mer Rouge',sinai:'Mont Sinaï',jerico:'Jéricho',silo:'Silo',hebrom:'Hebron',carmelo:'Mont Carmel',babilonia:'Babylone' },
  };
  return subtitles[locale][cityId] ?? cityId;
}

export function getTourCommonText(locale: AppLocale, key: 'skip' | 'previous' | 'next' | 'tutorial' | 'phaseStep' | 'tapAbove' | 'tapBelow'): string {
  const data: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { skip:'Pular', previous:'Anterior', next:'Próximo', tutorial:'Tutorial inicial', phaseStep:'Fase 1 • {{current}} de {{total}}', tapAbove:'Toque no botão acima ↑', tapBelow:'Toque no menu abaixo ↓' },
    en: { skip:'Skip', previous:'Previous', next:'Next', tutorial:'Initial tutorial', phaseStep:'Phase 1 • {{current}} of {{total}}', tapAbove:'Tap the button above ↑', tapBelow:'Tap the menu below ↓' },
    es: { skip:'Omitir', previous:'Anterior', next:'Siguiente', tutorial:'Tutorial inicial', phaseStep:'Fase 1 • {{current}} de {{total}}', tapAbove:'Toca el botón de arriba ↑', tapBelow:'Toca el menú de abajo ↓' },
    fr: { skip:'Passer', previous:'Précédent', next:'Suivant', tutorial:'Tutoriel initial', phaseStep:'Phase 1 • {{current}} sur {{total}}', tapAbove:'Touchez le bouton ci-dessus ↑', tapBelow:'Touchez le menu ci-dessous ↓' },
  };
  return data[locale][key] ?? data['pt-BR'][key];
}

export function getQuizTutorialHint(locale: AppLocale, key: 'hint50' | 'hintReference' | 'hintSkip' | 'startQuiz'): string {
  const data: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { hint50:'elimina 2 alternativas erradas.', hintReference:'mostra o livro e versículo.', hintSkip:'avança para a próxima se estiver difícil.', startQuiz:'Começar Fase 1!' },
    en: { hint50:'eliminates 2 incorrect answers.', hintReference:'shows the book and verse.', hintSkip:'advances to the next phase if it is difficult.', startQuiz:'Start Phase 1!' },
    es: { hint50:'elimina 2 alternativas incorrectas.', hintReference:'muestra el libro e versículo.', hintSkip:'avanza a la siguiente fase si resulta difícil.', startQuiz:'¡Empezar Fase 1!' },
    fr: { hint50:'supprime 2 mauvaises réponses.', hintReference:'affiche le livre et le verset.', hintSkip:'passe à la phase suivante si elle semble difficile.', startQuiz:'Commencer la Phase 1 !' },
  };
  return data[locale][key] ?? data['pt-BR'][key];
}

export function getAdmobText(locale: AppLocale, key: 'offline' | 'unavailable' | 'openError'): string {
  const data: Record<AppLocale, Record<string, string>> = {
    'pt-BR': { offline:'Sem conexão com a internet. Ligue o Wi-Fi ou os Dados Móveis para assistir ao anúncio.', unavailable:'Anúncio indisponível no momento. Verifique sua conexão com a internet.', openError:'Erro ao abrir anúncio' },
    en: { offline:'No internet connection. Turn on Wi-Fi or mobile data to watch the ad.', unavailable:'Ad unavailable at the moment. Check your internet connection.', openError:'Error opening ad' },
    es: { offline:'Sin conexión a Internet. Activa el Wi-Fi o los datos móviles para ver el anuncio.', unavailable:'Anuncio no disponible en este momento. Comprueba tu conexión a Internet.', openError:'Error al abrir el anuncio' },
    fr: { offline:'Sans connexion Internet. Activez le Wi-Fi ou les données mobiles pour regarder la publicité.', unavailable:'Publicité indisponible pour le moment. Vérifiez votre connexion Internet.', openError:'Erreur lors de l’ouverture de la publicité' },
  };
  return data[locale][key] ?? data['pt-BR'][key];
}
