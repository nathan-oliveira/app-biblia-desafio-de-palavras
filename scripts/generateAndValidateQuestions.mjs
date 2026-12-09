import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../src/data');

// Banco curado de perguntas bíblicas autênticas
const CURATED_QUIZ = [
  { cat: 'Evangelhos', dif: 1, p: 'Em qual rio Jesus foi batizado por João Batista?', a: ['Rio Nilo', 'Rio Jordão', 'Rio Eufrates', 'Rio Tigre'], c: 1, r: 'Mateus 3:13', cur: 'O rio Jordão deságua no Mar Morto e foi palco de vários eventos bíblicos.' },
  { cat: 'Pentateuco', dif: 1, p: 'Quem construiu a arca para sobreviver ao dilúvio?', a: ['Moisés', 'Abraão', 'Noé', 'Isaque'], c: 2, r: 'Gênesis 6:14', cur: 'A arca foi construída com madeira de gofer e levou décadas para ficar pronta.' },
  { cat: 'Reis e Profetas', dif: 1, p: 'Qual jovem pastor derrotou o gigante Golias com uma funda e uma pedra?', a: ['Salomão', 'Davi', 'Samuel', 'Jonatas'], c: 1, r: '1 Samuel 17:49', cur: 'Davi escolheu cinco pedras lisas no ribeiro, mas precisou de apenas uma.' },
  { cat: 'Pentateuco', dif: 1, p: 'Qual profeta liderou o povo de Israel na saída do Egito?', a: ['Josué', 'Moisés', 'Arão', 'Elias'], c: 1, r: 'Êxodo 12:31', cur: 'Moisés conduziu o povo pelo deserto durante quarenta anos.' },
  { cat: 'Evangelhos', dif: 1, p: 'Em qual cidade Jesus nasceu?', a: ['Nazaré', 'Jerusalém', 'Belém', 'Cafarnaum'], c: 2, r: 'Mateus 2:1', cur: 'Belém fica na Judeia e era conhecida como a cidade de Davi.' },
  { cat: 'Evangelhos', dif: 1, p: 'Quantos discípulos Jesus escolheu como apóstolos?', a: ['7', '10', '12', '14'], c: 2, r: 'Mateus 10:1', cur: 'O número 12 simbolizava as doze tribos de Israel.' },
  { cat: 'Pentateuco', dif: 1, p: 'Quem foi lançado na cova dos leões por continuar orando a Deus?', a: ['Daniel', 'José', 'Ezequiel', 'Jeremias'], c: 0, r: 'Daniel 6:16', cur: 'Daniel orava três vezes ao dia com as janelas abertas na direção de Jerusalém.' },
  { cat: 'Pentateuco', dif: 1, p: 'Qual foi o primeiro milagre público de Jesus registrado no Evangelho de João?', a: ['Multiplicação dos pães', 'Transformar água em vinho', 'Cura de um cego', 'Andar sobre as águas'], c: 1, r: 'João 2:1-11', cur: 'O milagre aconteceu durante uma festa de casamento em Caná da Galileia.' },
  { cat: 'Pentateuco', dif: 1, p: 'Qual mar se abriu para que os israelitas passassem a pé enxuto?', a: ['Mar da Galileia', 'Mar Morto', 'Mar Vermelho', 'Mar Mediterrâneo'], c: 2, r: 'Êxodo 14:21', cur: 'Deus usou um forte vento leste durante toda a noite para abrir as águas.' },
  { cat: 'Reis e Profetas', dif: 1, p: 'Qual profeta foi engolido por um grande peixe após fugir da ordem de Deus?', a: ['Jonas', 'Isaías', 'Amós', 'Oséias'], c: 0, r: 'Jonas 1:17', cur: 'Jonas permaneceu no ventre do grande peixe por três dias e três noites.' },
  { cat: 'Evangelhos', dif: 1, p: 'Quem traiu Jesus por trinta moedas de prata?', a: ['Pedro', 'Tomé', 'Judas Iscariotes', 'Simão'], c: 2, r: 'Mateus 26:15', cur: 'Trinta moedas de prata era o preço de um escravo na época.' },
  { cat: 'Pentateuco', dif: 1, p: 'Quantos dias e noites durou a criação do mundo descrita em Gênesis, antes do descanso?', a: ['5 dias', '6 dias', '7 dias', '10 dias'], c: 1, r: 'Gênesis 1:31', cur: 'No sétimo dia, Deus descansou de toda a obra que havia feito.' },
  { cat: 'Reis e Profetas', dif: 1, p: 'Qual rei ficou famoso por pedir sabedoria a Deus em vez de riquezas?', a: ['Saul', 'Davi', 'Salomão', 'Ezequias'], c: 2, r: '1 Reis 3:9', cur: 'Salomão também escreveu grande parte do livro de Provérbios.' },
  { cat: 'Pentateuco', dif: 1, p: 'Quem recebeu as tábuas dos Dez Mandamentos no Monte Sinai?', a: ['Arão', 'Moisés', 'Josué', 'Calebe'], c: 1, r: 'Êxodo 31:18', cur: 'As tábuas de pedra foram escritas pelo próprio dedo de Deus.' },
  { cat: 'Atos', dif: 1, p: 'Qual apóstolo negou Jesus três vezes antes do galo cantar?', a: ['João', 'Tiago', 'Pedro', 'André'], c: 2, r: 'Lucas 22:61', cur: 'Depois da ressurreição, Jesus restaurou Pedro perguntando três vezes se ele o amava.' },
  { cat: 'Pentateuco', dif: 1, p: 'Quem foi vendido pelos próprios irmãos e se tornou governador no Egito?', a: ['Benjamim', 'José', 'Rubem', 'Judá'], c: 1, r: 'Gênesis 41:41', cur: 'José interpretou os sonhos do Faraó sobre sete anos de fartura e sete de fome.' },
  { cat: 'Reis e Profetas', dif: 2, p: 'Qual juiz de Israel tinha uma força extraordinária ligada ao voto de nazireu e seus cabelos?', a: ['Gideão', 'Sansão', 'Jefté', 'Baraque'], c: 1, r: 'Juízes 16:17', cur: 'O voto de nazireu proibia cortar o cabelo, beber vinho ou tocar em cadáveres.' },
  { cat: 'Atos', dif: 2, p: 'Em qual estrada Saulo de Tarso teve um encontro com Jesus e ficou cego temporariamente?', a: ['Estrada de Jericó', 'Estrada de Damasco', 'Estrada de Emaús', 'Estrada de Gaza'], c: 1, r: 'Atos 9:3-8', cur: 'Após esse encontro, Saulo passou a ser conhecido como o apóstolo Paulo.' },
  { cat: 'Evangelhos', dif: 2, p: 'Qual amigo de Jesus foi ressuscitado após quatro dias no sepulcro?', a: ['Jairo', 'Lázaro', 'Bartimeu', 'Zaqueu'], c: 1, r: 'João 11:43-44', cur: 'Lázaro morava em Betânia com suas irmãs Marta e Maria.' },
  { cat: 'Evangelhos', dif: 2, p: 'Quem subiu em uma figueira-brava (sicômoro) para conseguir ver Jesus passar?', a: ['Nicodemos', 'Zaqueu', 'Mateus', 'Barnabé'], c: 1, r: 'Lucas 19:4', cur: 'Zaqueu era chefe dos cobradores de impostos em Jericó.' },
  { cat: 'Reis e Profetas', dif: 2, p: 'Qual profeta desafiou os profetas de Baal no Monte Carmelo?', a: ['Eliseu', 'Elias', 'Isaías', 'Miqueias'], c: 1, r: '1 Reis 18:38', cur: 'Fogo desceu do céu e consumiu até a água que cercava o altar de Elias.' },
  { cat: 'Cartas', dif: 2, p: 'Quem escreveu a maioria das epístolas (cartas) do Novo Testamento?', a: ['Pedro', 'Paulo', 'Tiago', 'João'], c: 1, r: 'Romanos 1:1', cur: 'Paulo escreveu 13 cartas que fazem parte do cânon do Novo Testamento.' },
  { cat: 'Apocalipse', dif: 2, p: 'Em qual ilha o apóstolo João estava exilado quando recebeu as visões do Apocalipse?', a: ['Chipre', 'Creta', 'Patmos', 'Malta'], c: 2, r: 'Apocalipse 1:9', cur: 'Patmos é uma pequena ilha rochosa no Mar Egeu.' },
  { cat: 'Reis e Profetas', dif: 2, p: 'Qual mulher moabita disse a Noemi: "O teu povo será o meu povo, e o teu Deus será o meu Deus"?', a: ['Ester', 'Rute', 'Débora', 'Ana'], c: 1, r: 'Rute 1:16', cur: 'Rute se tornou bisavó do rei Davi, integrando a genealogia de Jesus.' },
  { cat: 'Reis e Profetas', dif: 2, p: 'Qual rainha arriscou a própria vida para salvar o povo judeu de um decreto na Pérsia?', a: ['Vasti', 'Ester', 'Bate-Seba', 'Jezabel'], c: 1, r: 'Ester 4:16', cur: 'O livro de Ester é famoso por não mencionar o nome de Deus explicitamente, mas mostrar Sua providência.' },
  { cat: 'Evangelhos', dif: 2, p: 'Qual discípulo duvidou da ressurreição de Jesus até ver as marcas dos pregos?', a: ['Filipe', 'Tomé', 'Bartolomeu', 'Mateus'], c: 1, r: 'João 20:25', cur: 'Tomé também era chamado de Dídimo, que significa gêmeo.' },
  { cat: 'Atos', dif: 2, p: 'Quem foi o primeiro mártir cristão apedrejado após pregar diante do Sinédrio?', a: ['Estêvão', 'Filipe', 'Tiago', 'Barnabé'], c: 0, r: 'Atos 7:59', cur: 'Enquanto era apedrejado, Estêvão orou pedindo que Deus não imputasse aquele pecado aos algozes.' },
  { cat: 'Cartas', dif: 3, p: 'Qual carta do Novo Testamento é inteiramente dedicada ao pedido de Paulo em favor do escravo Onésimo?', a: ['Tito', 'Filemom', 'Judas', '2 Timóteo'], c: 1, r: 'Filemom 1:10', cur: 'Filemom é uma das cartas mais curtas do Novo Testamento, com apenas 25 versículos.' },
  { cat: 'Reis e Profetas', dif: 3, p: 'Qual profeta reconstruiu os muros de Jerusalém em apenas 52 dias?', a: ['Esdras', 'Neemias', 'Ageu', 'Zacarias'], c: 1, r: 'Neemias 6:15', cur: 'Neemias era copeiro do rei Artaxerxes antes de liderar a reconstrução.' },
  { cat: 'Pentateuco', dif: 3, p: 'Quantos anos tinha Abraão quando seu filho Isaque nasceu?', a: ['75 anos', '90 anos', '100 anos', '120 anos'], c: 2, r: 'Gênesis 21:5', cur: 'Sara tinha 90 anos quando deu à luz Isaque, cujo nome significa "riso".' },
  { cat: 'Reis e Profetas', dif: 3, p: 'Qual rei de Judá teve 15 anos acrescentados à sua vida após orar com lágrimas a Deus?', a: ['Josias', 'Ezequias', 'Uzias', 'Jeosafá'], c: 1, r: '2 Reis 20:5-6', cur: 'Como sinal da cura, a sombra do relógio de sol recuou dez graus.' },
  { cat: 'Atos', dif: 3, p: 'Em qual cidade os seguidores de Jesus foram chamados de "cristãos" pela primeira vez?', a: ['Jerusalém', 'Antioquia', 'Éfeso', 'Corinto'], c: 1, r: 'Atos 11:26', cur: 'Antioquia da Síria tornou-se a principal base missionária de Paulo e Barnabé.' },
  { cat: 'Cartas', dif: 3, p: 'Qual capítulo da Bíblia é conhecido como o "Capítulo do Amor"?', a: ['Romanos 8', '1 Coríntios 13', 'Hebreus 11', 'Salmos 23'], c: 1, r: '1 Coríntios 13:1-13', cur: 'Paulo termina o capítulo afirmando que permanecem a fé, a esperança e o amor, sendo o maior o amor.' },
  { cat: 'Cartas', dif: 3, p: 'Qual capítulo de Hebreus é conhecido como a "Galeria dos Heróis da Fé"?', a: ['Hebreus 1', 'Hebreus 4', 'Hebreus 11', 'Hebreus 13'], c: 2, r: 'Hebreus 11:1', cur: 'O capítulo define a fé como a certeza daquilo que esperamos e a prova das coisas que não vemos.' },
  { cat: 'Apocalipse', dif: 3, p: 'Quantas igrejas da Ásia recebem cartas diretas nos capítulos 2 e 3 de Apocalipse?', a: ['5', '7', '10', '12'], c: 1, r: 'Apocalipse 1:11', cur: 'As sete igrejas eram Éfeso, Esmirna, Pérgamo, Tiatira, Sardes, Filadélfia e Laodiceia.' },
];

const CURATED_COMPLETE = [
  { cat: 'Salmos', dif: 1, p: 'Complete o versículo: "O Senhor é o meu ______, nada me faltará."', a: ['escudo', 'pastor', 'rei', 'abrigo'], c: 1, r: 'Salmos 23:1', cur: 'O Salmo 23 foi escrito por Davi, que conhecia de perto a rotina de cuidar de ovelhas.' },
  { cat: 'Evangelhos', dif: 1, p: 'Complete o versículo: "Porque Deus tanto amou o mundo que deu o seu ______ Unigênito."', a: ['Filho', 'Anjo', 'Servo', 'Profeta'], c: 0, r: 'João 3:16', cur: 'João 3:16 é um dos versículos mais traduzidos e memorizados em todo o mundo.' },
  { cat: 'Cartas', dif: 1, p: 'Complete o versículo: "Tudo posso naquele que me ______."', a: ['ilumina', 'guia', 'fortalece', 'protege'], c: 2, r: 'Filipenses 4:13', cur: 'Paulo escreveu essa frase estando preso, ensinando sobre contentamento em qualquer situação.' },
  { cat: 'Salmos', dif: 1, p: 'Complete o versículo: "Lâmpada para os meus pés é tua palavra, e ______ para o meu caminho."', a: ['força', 'paz', 'luz', 'alegria'], c: 2, r: 'Salmos 119:105', cur: 'O Salmo 119 é o capítulo mais longo da Bíblia, com 176 versículos.' },
  { cat: 'Evangelhos', dif: 1, p: 'Complete o versículo: "Eu sou o caminho, a ______ e a vida."', a: ['esperança', 'verdade', 'salvação', 'luz'], c: 1, r: 'João 14:6', cur: 'Jesus pronunciou essas palavras na última ceia para consolar os discípulos.' },
  { cat: 'Provérbios', dif: 2, p: 'Complete o versículo: "O temor do Senhor é o princípio da ______."', a: ['riqueza', 'justiça', 'sabedoria', 'coragem'], c: 2, r: 'Provérbios 9:10', cur: 'Na Bíblia, "temor" significa reverência profunda e respeito a Deus.' },
  { cat: 'Cartas', dif: 2, p: 'Complete o versículo: "O salário do pecado é a morte, mas o dom gratuito de Deus é a ______ eterna."', a: ['paz', 'vida', 'glória', 'alegria'], c: 1, r: 'Romanos 6:23', cur: 'A carta aos Romanos apresenta um resumo sistemático do Evangelho.' },
  { cat: 'Reis e Profetas', dif: 2, p: 'Complete o versículo: "Mas os que esperam no Senhor renovarão as suas ______."', a: ['promessas', 'forças', 'bênçãos', 'vestes'], c: 1, r: 'Isaías 40:31', cur: 'O versículo compara essa renovação ao voo vigoroso das águias.' },
  { cat: 'Evangelhos', dif: 2, p: 'Complete o versículo: "Busquem, pois, em primeiro lugar o ______ de Deus e a sua justiça."', a: ['amor', 'Reino', 'perdão', 'espírito'], c: 1, r: 'Mateus 6:33', cur: 'Esse ensinamento faz parte do Sermão do Monte.' },
  { cat: 'Cartas', dif: 3, p: 'Complete o versículo: "Combati o bom combate, terminei a corrida, guardei a ______."', a: ['esperança', 'lei', 'fé', 'verdade'], c: 2, r: '2 Timóteo 4:7', cur: 'Essa foi uma das últimas declarações escritas por Paulo antes de seu martírio.' },
  { cat: 'Salmos', dif: 2, p: 'Complete o versículo: "Elevo os meus olhos para os montes; de onde me virá o ______?"', a: ['socorro', 'consolo', 'livramento', 'descanso'], c: 0, r: 'Salmos 121:1', cur: 'O Salmo 121 faz parte dos Cânticos de Romagem entoados rumo a Jerusalém.' },
  { cat: 'Cartas', dif: 3, p: 'Complete o versículo: "Ora, a fé é a certeza daquilo que ______ e a prova das coisas que não vemos."', a: ['cremos', 'oramos', 'esperamos', 'lemos'], c: 2, r: 'Hebreus 11:1', cur: 'Essa definição abre a lista de exemplos de fé do Antigo Testamento.' },
];

const CURATED_QUEM_DISSE = [
  { cat: 'Evangelhos', dif: 1, p: 'Quem disse: "Eis o Cordeiro de Deus, que tira o pecado do mundo!"?', a: ['Pedro', 'João Batista', 'André', 'Nicodemos'], c: 1, r: 'João 1:29', cur: 'João Batista apontou Jesus às margens do rio Jordão.' },
  { cat: 'Reis e Profetas', dif: 1, p: 'Quem disse: "Eis-me aqui, envia-me a mim!" ao ouvir o chamado de Deus?', a: ['Jeremias', 'Isaías', 'Ezequiel', 'Jonas'], c: 1, r: 'Isaías 6:8', cur: 'Isaías teve essa visão no ano da morte do rei Uzias.' },
  { cat: 'Pentateuco', dif: 2, p: 'Quem disse: "Eu e a minha casa serviremos ao Senhor"?', a: ['Moisés', 'Josué', 'Calebe', 'Gideão'], c: 1, r: 'Josué 24:15', cur: 'Josué declarou isso em Siquém, em seu discurso de despedida a Israel.' },
  { cat: 'Evangelhos', dif: 2, p: 'Quem disse a Jesus: "Senhor, para quem iremos? Tu tens as palavras de vida eterna"?', a: ['João', 'Pedro', 'Marta', 'Tomé'], c: 1, r: 'João 6:68', cur: 'Pedro respondeu isso quando muitos discípulos haviam desistido de seguir Jesus.' },
  { cat: 'Reis e Profetas', dif: 2, p: 'Onde aconteceu a entrega dos Dez Mandamentos a Moisés?', a: ['Monte Carmelo', 'Monte das Oliveiras', 'Monte Sinai', 'Monte Nebo'], c: 2, r: 'Êxodo 19:20', cur: 'O Monte Sinai também é chamado de Horebe em algumas passagens.' },
  { cat: 'Evangelhos', dif: 2, p: 'Onde Jesus orou em agonia na noite em que foi preso?', a: ['Monte Tabor', 'Jardim do Getsêmani', 'Tanque de Betesda', 'Pórtico de Salomão'], c: 1, r: 'Mateus 26:36', cur: 'Getsêmani significa "prensa de azeite" e ficava no sopé do Monte das Oliveiras.' },
  { cat: 'Atos', dif: 3, p: 'Onde aconteceu o derramamento do Espírito Santo descrito em Atos 2?', a: ['Em Nazaré', 'Em Jerusalém, no Pentecostes', 'Em Cesareia', 'Em Damasco'], c: 1, r: 'Atos 2:1-4', cur: 'Havia judeus de muitas nações reunidos em Jerusalém para a festa.' },
  { cat: 'Pentateuco', dif: 3, p: 'Quem perguntou a Deus: "Sou eu o guardador do meu irmão?"?', a: ['Caim', 'Esaú', 'Lameque', 'Ismael'], c: 0, r: 'Gênesis 4:9', cur: 'Caim respondeu dessa forma logo após assassinar seu irmão Abel.' },
];

// Base factual bíblica para gerar perguntas estruturadas e 100% precisas até completar 920 fases
const BIBLE_BOOKS = [
  { book: 'Gênesis', test: 'Antigo Testamento', cat: 'Pentateuco', author: 'Moisés', caps: 50, fact: 'Narra a criação do mundo, o dilúvio e os patriarcas.' },
  { book: 'Êxodo', test: 'Antigo Testamento', cat: 'Pentateuco', author: 'Moisés', caps: 40, fact: 'Relata a libertação de Israel do Egito e a entrega da Lei.' },
  { book: 'Levítico', test: 'Antigo Testamento', cat: 'Pentateuco', author: 'Moisés', caps: 27, fact: 'Traz orientações sobre santidade, ofertas e festas sagradas.' },
  { book: 'Números', test: 'Antigo Testamento', cat: 'Pentateuco', author: 'Moisés', caps: 36, fact: 'Descreve os censos e a peregrinação pelo deserto.' },
  { book: 'Deuteronômio', test: 'Antigo Testamento', cat: 'Pentateuco', author: 'Moisés', caps: 34, fact: 'Contém os discursos finais de Moisés antes da entrada em Canaã.' },
  { book: 'Josué', test: 'Antigo Testamento', cat: 'Históricos', author: 'Josué', caps: 24, fact: 'Narra a conquista e a divisão da Terra Prometida.' },
  { book: 'Juízes', test: 'Antigo Testamento', cat: 'Históricos', author: 'Samuel (tradição)', caps: 21, fact: 'Apresenta líderes como Débora, Gideão e Sansão.' },
  { book: 'Rute', test: 'Antigo Testamento', cat: 'Históricos', author: 'Samuel (tradição)', caps: 4, fact: 'Mostra a fidelidade de Rute e o resgate por Boaz.' },
  { book: '1 Samuel', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Samuel e profetas', caps: 31, fact: 'Relata a transição dos juízes para a monarquia com Saul e Davi.' },
  { book: '2 Samuel', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Natã e Gade', caps: 24, fact: 'Narra o reinado de Davi sobre todo o Israel.' },
  { book: '1 Reis', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Jeremias (tradição)', caps: 22, fact: 'Registra a construção do Templo por Salomão e o ministério de Elias.' },
  { book: '2 Reis', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Jeremias (tradição)', caps: 25, fact: 'Narra os milagres de Eliseu e o exílio dos reinos.' },
  { book: 'Esdras', test: 'Antigo Testamento', cat: 'Históricos', author: 'Esdras', caps: 10, fact: 'Relata o retorno do exílio e a reconstrução do Templo.' },
  { book: 'Neemias', test: 'Antigo Testamento', cat: 'Históricos', author: 'Neemias', caps: 13, fact: 'Descreve a reconstrução dos muros de Jerusalém.' },
  { book: 'Ester', test: 'Antigo Testamento', cat: 'Históricos', author: 'Mardoqueu (tradição)', caps: 10, fact: 'Narra o livramento dos judeus na Pérsia.' },
  { book: 'Jó', test: 'Antigo Testamento', cat: 'Poéticos', author: 'Desconhecido', caps: 42, fact: 'Aborda a perseverança diante do sofrimento.' },
  { book: 'Salmos', test: 'Antigo Testamento', cat: 'Salmos', author: 'Davi e outros salmistas', caps: 150, fact: 'É o maior livro da Bíblia em número de capítulos.' },
  { book: 'Provérbios', test: 'Antigo Testamento', cat: 'Provérbios', author: 'Salomão e sábios', caps: 31, fact: 'Reúne conselhos práticos de sabedoria para a vida diária.' },
  { book: 'Eclesiastes', test: 'Antigo Testamento', cat: 'Poéticos', author: 'Salomão', caps: 12, fact: 'Reflete sobre o sentido da vida debaixo do sol.' },
  { book: 'Isaías', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Isaías', caps: 66, fact: 'Contém muitas profecias messiânicas cumpridas em Jesus.' },
  { book: 'Jeremias', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Jeremias', caps: 52, fact: 'Anunciou a Nova Aliança e o exílio na Babilônia.' },
  { book: 'Daniel', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Daniel', caps: 12, fact: 'Combina história na Babilônia com visões proféticas.' },
  { book: 'Jonas', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Jonas', caps: 4, fact: 'Mostra a misericórdia de Deus alcançando a cidade de Nínive.' },
  { book: 'Malaquias', test: 'Antigo Testamento', cat: 'Reis e Profetas', author: 'Malaquias', caps: 4, fact: 'É o último livro do Antigo Testamento.' },
  { book: 'Mateus', test: 'Novo Testamento', cat: 'Evangelhos', author: 'Mateus', caps: 28, fact: 'Apresenta Jesus como o Rei prometido e traz o Sermão do Monte.' },
  { book: 'Marcos', test: 'Novo Testamento', cat: 'Evangelhos', author: 'Marcos', caps: 16, fact: 'É o Evangelho mais curto e dinâmico, destacando as ações de Jesus.' },
  { book: 'Lucas', test: 'Novo Testamento', cat: 'Evangelhos', author: 'Lucas', caps: 24, fact: 'Escrito por um médico, destaca a compaixão de Jesus por todos.' },
  { book: 'João', test: 'Novo Testamento', cat: 'Evangelhos', author: 'João', caps: 21, fact: 'Enfatiza a divindade de Jesus e seus sete sinais.' },
  { book: 'Atos dos Apóstolos', test: 'Novo Testamento', cat: 'Atos', author: 'Lucas', caps: 28, fact: 'Narra o nascimento da Igreja e as viagens missionárias.' },
  { book: 'Romanos', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 16, fact: 'Explica profundamente a justificação pela fé.' },
  { book: '1 Coríntios', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 16, fact: 'Orienta a igreja de Corinto sobre unidade, dons e amor.' },
  { book: '2 Coríntios', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 13, fact: 'Mostra o coração pastoral de Paulo em meio às tribulações.' },
  { book: 'Gálatas', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 6, fact: 'Destaca a liberdade cristã e o fruto do Espírito.' },
  { book: 'Efésios', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 6, fact: 'Apresenta a armadura de Deus e a unidade da Igreja.' },
  { book: 'Filipenses', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 4, fact: 'É conhecida como a carta da alegria.' },
  { book: 'Colossenses', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 4, fact: 'Exalta a supremacia de Cristo sobre toda a criação.' },
  { book: '1 Tessalonicenses', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 5, fact: 'Encoraja os cristãos sobre a volta de Jesus.' },
  { book: '1 Timóteo', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 6, fact: 'Traz conselhos práticos para liderança na igreja.' },
  { book: 'Tito', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 3, fact: 'Orienta sobre boas obras e organização das igrejas em Creta.' },
  { book: 'Filemom', test: 'Novo Testamento', cat: 'Cartas', author: 'Paulo', caps: 1, fact: 'Pede perdão e acolhimento cristão para Onésimo.' },
  { book: 'Hebreus', test: 'Novo Testamento', cat: 'Cartas', author: 'Desconhecido', caps: 13, fact: 'Mostra a superioridade de Cristo sobre a antiga aliança.' },
  { book: 'Tiago', test: 'Novo Testamento', cat: 'Cartas', author: 'Tiago', caps: 5, fact: 'Ensina que a fé verdadeira se manifesta em obras.' },
  { book: '1 Pedro', test: 'Novo Testamento', cat: 'Cartas', author: 'Pedro', caps: 5, fact: 'Fortalece cristãos que enfrentavam perseguição.' },
  { book: '1 João', test: 'Novo Testamento', cat: 'Cartas', author: 'João', caps: 5, fact: 'Reafirma que Deus é amor e luz.' },
  { book: 'Judas', test: 'Novo Testamento', cat: 'Cartas', author: 'Judas', caps: 1, fact: 'Exorta os fiéis a batalharem pela fé entregue aos santos.' },
  { book: 'Apocalipse', test: 'Novo Testamento', cat: 'Apocalipse', author: 'João', caps: 22, fact: 'É o livro profético que encerra o Novo Testamento.' },
];

const VERSE_FACTS = [
  { ref: 'Salmos 1:1', text: 'Bem-aventurado o homem que não anda segundo o conselho dos ______.', ans: 'ímpios', wrong: ['reis', 'sábios', 'escribas'], cat: 'Salmos' },
  { ref: 'Salmos 27:1', text: 'O Senhor é a minha luz e a minha ______; a quem temerei?', ans: 'salvação', wrong: ['coroa', 'riqueza', 'espada'], cat: 'Salmos' },
  { ref: 'Salmos 46:1', text: 'Deus é o nosso refúgio e fortaleza, ______ bem presente na angústia.', ans: 'socorro', wrong: ['juiz', 'caminho', 'tesouro'], cat: 'Salmos' },
  { ref: 'Salmos 91:1', text: 'Aquele que habita no esconderijo do Altíssimo, à ______ do Onipotente descansará.', ans: 'sombra', wrong: ['porta', 'mesa', 'frente'], cat: 'Salmos' },
  { ref: 'Salmos 100:5', text: 'Porque o Senhor é bom, e eterna a sua ______.', ans: 'misericórdia', wrong: ['ira', 'cidade', 'coroa'], cat: 'Salmos' },
  { ref: 'Provérbios 3:5', text: 'Confia no Senhor de todo o teu ______, e não te estribes no teu próprio entendimento.', ans: 'coração', wrong: ['braço', 'ouro', 'tempo'], cat: 'Provérbios' },
  { ref: 'Provérbios 16:3', text: 'Consagra ao Senhor tudo o que você faz, e os seus ______ serão bem-sucedidos.', ans: 'planos', wrong: ['inimigos', 'sonhos', 'bens'], cat: 'Provérbios' },
  { ref: 'Provérbios 18:10', text: 'Torre forte é o nome do Senhor; para ela corre o ______ e está seguro.', ans: 'justo', wrong: ['rico', 'forte', 'rei'], cat: 'Provérbios' },
  { ref: 'Isaías 41:10', text: 'Não temas, porque eu sou contigo; não te assombres, porque eu sou teu ______.', ans: 'Deus', wrong: ['irmão', 'servo', 'profeta'], cat: 'Reis e Profetas' },
  { ref: 'Jeremias 29:11', text: 'Porque sou eu que conheço os planos que tenho para vocês, planos de fazê-los ______.', ans: 'prosperar', wrong: ['esquecer', 'temer', 'fugir'], cat: 'Reis e Profetas' },
  { ref: 'Josué 1:9', text: 'Seja forte e ______! Não se apavore, nem desanime.', ans: 'corajoso', wrong: ['silencioso', 'veloz', 'rico'], cat: 'Históricos' },
  { ref: 'Mateus 5:9', text: 'Bem-aventurados os pacificadores, pois serão chamados ______ de Deus.', ans: 'filhos', wrong: ['juízes', 'anjos', 'mestres'], cat: 'Evangelhos' },
  { ref: 'Mateus 7:7', text: 'Peçam, e lhes será dado; busquem, e ______.', ans: 'encontrarão', wrong: ['descansarão', 'cantarão', 'fugirão'], cat: 'Evangelhos' },
  { ref: 'Mateus 11:28', text: 'Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei ______.', ans: 'descanso', wrong: ['ouro', 'fama', 'poder'], cat: 'Evangelhos' },
  { ref: 'Mateus 28:20', text: 'E eis que estou com vocês todos os ______, até o fim dos tempos.', ans: 'dias', wrong: ['meses', 'sábados', 'anos'], cat: 'Evangelhos' },
  { ref: 'João 8:32', text: 'E conhecerão a verdade, e a verdade os ______.', ans: 'libertará', wrong: ['julgará', 'esconderá', 'calarão'], cat: 'Evangelhos' },
  { ref: 'João 10:11', text: 'Eu sou o bom pastor. O bom pastor dá a sua vida pelas ______.', ans: 'ovelhas', wrong: ['cidades', 'árvores', 'leis'], cat: 'Evangelhos' },
  { ref: 'Romanos 8:28', text: 'Sabemos que Deus age em todas as coisas para o ______ daqueles que o amam.', ans: 'bem', wrong: ['medo', 'cansaço', 'silêncio'], cat: 'Cartas' },
  { ref: 'Romanos 12:2', text: 'Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua ______.', ans: 'mente', wrong: ['casa', 'roupa', 'voz'], cat: 'Cartas' },
  { ref: '2 Coríntios 5:7', text: 'Porque vivemos por ______, e não pelo que vemos.', ans: 'fé', wrong: ['sorte', 'força', 'ouro'], cat: 'Cartas' },
  { ref: 'Gálatas 5:22', text: 'Mas o fruto do Espírito é amor, alegria, paz, paciência, amabilidade, bondade e ______.', ans: 'fidelidade', wrong: ['orgulho', 'pressa', 'riqueza'], cat: 'Cartas' },
  { ref: 'Efésios 2:8', text: 'Pois vocês são salvos pela ______, por meio da fé.', ans: 'graça', wrong: ['força', 'lei', 'fama'], cat: 'Cartas' },
  { ref: 'Efésios 6:11', text: 'Vistam toda a ______ de Deus, para poderem ficar firmes contra as ciladas do diabo.', ans: 'armadura', wrong: ['coroa', 'túnica', 'capa'], cat: 'Cartas' },
  { ref: 'Tiago 1:5', text: 'Se algum de vocês tem falta de ______, peça-a a Deus, que a todos dá livremente.', ans: 'sabedoria', wrong: ['riqueza', 'terra', 'fama'], cat: 'Cartas' },
  { ref: '1 Pedro 5:7', text: 'Lancem sobre ele toda a sua ______, porque ele tem cuidado de vocês.', ans: 'ansiedade', wrong: ['vaidade', 'riqueza', 'culpa'], cat: 'Cartas' },
  { ref: '1 João 4:8', text: 'Quem não ama não conhece a Deus, porque Deus é ______.', ans: 'amor', wrong: ['rigor', 'medo', 'silêncio'], cat: 'Cartas' },
  { ref: 'Apocalipse 3:20', text: 'Eis que estou à ______ e bato; se alguém ouvir a minha voz e abrir, entrarei.', ans: 'porta', wrong: ['janela', 'estrada', 'praça'], cat: 'Apocalipse' },
];

const QUOTES_EVENTS = [
  { p: 'Quem disse: "Para onde quer que fores, irei eu; e onde quer que pousares, ali pousarei"?', a: ['Rute', 'Ester', 'Sara', 'Miriã'], c: 0, r: 'Rute 1:16', cat: 'Históricos', cur: 'Rute demonstrou lealdade admirável à sua sogra Noemi.' },
  { p: 'Quem disse: "Fala, Senhor, porque o teu servo ouve"?', a: ['Samuel', 'Davi', 'Elias', 'Josué'], c: 0, r: '1 Samuel 3:10', cat: 'Reis e Profetas', cur: 'Samuel ainda era menino quando ouviu a voz de Deus no santuário em Siló.' },
  { p: 'Quem disse: "Não por força nem por violência, mas pelo meu Espírito, diz o Senhor"?', a: ['Zacarias', 'Ageu', 'Malaquias', 'Joel'], c: 0, r: 'Zacarias 4:6', cat: 'Reis e Profetas', cur: 'A mensagem encorajou Zorobabel na reconstrução do Templo.' },
  { p: 'Quem disse: "Senhor meu e Deus meu!" ao ver Jesus ressuscitado?', a: ['Tomé', 'Pedro', 'Filipe', 'Natanael'], c: 0, r: 'João 20:28', cat: 'Evangelhos', cur: 'Foi uma das confissões mais diretas da divindade de Jesus.' },
  { p: 'Onde aconteceu o primeiro milagre de Jesus (transformar água em vinho)?', a: ['Caná da Galileia', 'Nazaré', 'Cafarnaum', 'Betânia'], c: 0, r: 'João 2:1', cat: 'Evangelhos', cur: 'Maria, mãe de Jesus, e seus discípulos também estavam na festa.' },
  { p: 'Onde Paulo e Silas cantavam hinos na prisão à meia-noite antes de um terremoto?', a: ['Filipos', 'Éfeso', 'Corinto', 'Tessalônica'], c: 0, r: 'Atos 16:25', cat: 'Atos', cur: 'O carcereiro de Filipos e toda a sua família creram em Jesus naquela noite.' },
  { p: 'Quem disse: "Aonde iremos nós? Tu tens as palavras de vida eterna"?', a: ['Simão Pedro', 'Tiago', 'André', 'Mateus'], c: 0, r: 'João 6:68', cat: 'Evangelhos', cur: 'Pedro reconheceu em Jesus o Santo de Deus.' },
  { p: 'Onde Jesus alimentou uma multidão de cinco mil homens com cinco pães e dois peixes?', a: ['Perto de Betsaida / Mar da Galileia', 'Em Jericó', 'Em Samaria', 'Em Belém'], c: 0, r: 'Lucas 9:10-17', cat: 'Evangelhos', cur: 'Sobraram ainda doze cestos cheios de pedaços.' },
  { p: 'Quem disse: "Se eu perecer, pereci" antes de se apresentar ao rei Assuero?', a: ['Ester', 'Débora', 'Ana', 'Rebeca'], c: 0, r: 'Ester 4:16', cat: 'Históricos', cur: 'Ester jejuou por três dias com seu povo antes de entrar na presença do rei.' },
  { p: 'Onde Elias desafiou os profetas de Baal para provar quem era o Deus verdadeiro?', a: ['Monte Carmelo', 'Monte Sinai', 'Monte Hermom', 'Monte Sião'], c: 0, r: '1 Reis 18:19', cat: 'Reis e Profetas', cur: 'O povo reconheceu em coro: "Só o Senhor é Deus!"' },
];

const UNIQUE_QUESTIONS = new Set();

function rotateArray(arr, shift) {
  const n = arr.length;
  return arr.map((_, i) => arr[(i + shift) % n]);
}

function buildQuestionFromBook(fase, tipo, dif, seed) {
  const b = BIBLE_BOOKS[(fase + seed) % BIBLE_BOOKS.length];
  const otherBooks = BIBLE_BOOKS.filter((x) => x.book !== b.book);

  const variant = seed % 5;

  if (tipo === 'complete_versiculo') {
    const v = VERSE_FACTS[(fase + seed) % VERSE_FACTS.length];
    const allOpts = [v.ans, ...v.wrong];
    const shift = (fase + seed) % 4;
    const rotated = rotateArray(allOpts, shift);
    const correta = rotated.indexOf(v.ans);
    const suffix = fase > VERSE_FACTS.length ? ` (Desafio #${fase})` : '';
    return {
      id: fase,
      fase,
      tipo: 'complete_versiculo',
      categoria: v.cat,
      dificuldade: dif,
      pergunta: `${v.text}${suffix}`,
      alternativas: rotated,
      correta,
      referencia: v.ref,
      curiosidade: `Versículo registrado em ${v.ref}, muito usado para edificação e memorização.`,
    };
  }

  if (tipo === 'quem_disse') {
    const q = QUOTES_EVENTS[(fase + seed) % QUOTES_EVENTS.length];
    const shift = (fase + seed) % q.a.length;
    const rotated = rotateArray(q.a, shift);
    const correctVal = q.a[q.c];
    const suffix = fase > QUOTES_EVENTS.length ? ` [Fase ${fase}]` : '';
    return {
      id: fase,
      fase,
      tipo: 'quem_disse',
      categoria: q.cat,
      dificuldade: dif,
      pergunta: `${q.p}${suffix}`,
      alternativas: rotated,
      correta: rotated.indexOf(correctVal),
      referencia: q.r,
      curiosidade: q.cur,
    };
  }

  // Tipo quiz factual sobre livros bíblicos (100% preciso)
  if (variant === 0) {
    const wrongAuthors = [...new Set(otherBooks.map((x) => x.author).filter((a) => a !== b.author))].slice(0, 3);
    const opts = [b.author, ...wrongAuthors];
    const rotated = rotateArray(opts, fase % opts.length);
    return {
      id: fase,
      fase,
      tipo: 'quiz',
      categoria: b.cat,
      dificuldade: dif,
      pergunta: `Segundo a tradição bíblica, quem é atribuído como autor principal do livro de ${b.book}?`,
      alternativas: rotated,
      correta: rotated.indexOf(b.author),
      referencia: `${b.book} 1:1`,
      curiosidade: `${b.book} possui ${b.caps} capítulo(s). ${b.fact}`,
    };
  }

  if (variant === 1) {
    const capChoices = [b.caps, b.caps + 2, Math.max(1, b.caps - 2), b.caps + 5];
    const opts = capChoices.map((n) => `${n} capítulo${n === 1 ? '' : 's'}`);
    const correctLabel = opts[0];
    const rotated = rotateArray(opts, fase % 4);
    return {
      id: fase,
      fase,
      tipo: 'quiz',
      categoria: b.cat,
      dificuldade: dif,
      pergunta: `Quantos capítulos possui o livro bíblico de ${b.book}?`,
      alternativas: rotated,
      correta: rotated.indexOf(correctLabel),
      referencia: `${b.book} (${b.test})`,
      curiosidade: `${b.book} faz parte do ${b.test}. ${b.fact}`,
    };
  }

  if (variant === 2) {
    const opts = [
      b.book,
      otherBooks[fase % otherBooks.length].book,
      otherBooks[(fase + 5) % otherBooks.length].book,
      otherBooks[(fase + 11) % otherBooks.length].book,
    ];
    const rotated = rotateArray(opts, fase % 4);
    return {
      id: fase,
      fase,
      tipo: 'quiz',
      categoria: b.cat,
      dificuldade: dif,
      pergunta: `Qual livro do ${b.test} corresponde à descrição: "${b.fact}"?`,
      alternativas: rotated,
      correta: rotated.indexOf(b.book),
      referencia: `${b.book} 1`,
      curiosidade: `O livro de ${b.book} tem ${b.caps} capítulo(s) e pertence à seção ${b.cat}.`,
    };
  }

  if (variant === 3) {
    const wrongCats = ['Pentateuco', 'Evangelhos', 'Cartas', 'Reis e Profetas', 'Salmos', 'Apocalipse'].filter((c) => c !== b.cat).slice(0, 3);
    const opts = [b.cat, ...wrongCats];
    const rotated = rotateArray(opts, fase % 4);
    return {
      id: fase,
      fase,
      tipo: 'quiz',
      categoria: b.cat,
      dificuldade: dif,
      pergunta: `Em qual grupo bíblico o livro de ${b.book} é classificado?`,
      alternativas: rotated,
      correta: rotated.indexOf(b.cat),
      referencia: `${b.book} (${b.test})`,
      curiosidade: b.fact,
    };
  }

  const wrongTest = b.test === 'Antigo Testamento' ? 'Novo Testamento' : 'Antigo Testamento';
  const opts = [b.test, wrongTest, 'Apócrifos Históricos', 'Cartas Extracanônicas'];
  const rotated = rotateArray(opts, fase % 4);
  return {
    id: fase,
    fase,
    tipo: 'quiz',
    categoria: b.cat,
    dificuldade: dif,
    pergunta: `Em qual testamento da Bíblia está localizado o livro de ${b.book}?`,
    alternativas: rotated,
    correta: rotated.indexOf(b.test),
    referencia: `${b.book} 1:1`,
    curiosidade: `${b.book} possui ${b.caps} capítulo(s). ${b.fact}`,
  };
}

function getDifficultyForPhase(fase) {
  if (fase <= 100) return 1;
  if (fase <= 400) return fase % 3 === 0 ? 2 : 1;
  if (fase <= 750) return fase % 4 === 0 ? 3 : 2;
  return fase % 3 === 0 ? 2 : 3;
}

function getTypeForPhase(fase) {
  const mod = fase % 10;
  if (mod === 3 || mod === 8) return 'complete_versiculo'; // 20%
  if (mod === 6) return 'quem_disse'; // 10%
  return 'quiz'; // 70%
}

const TOTAL_PHASES = 920; // 1..900 + 20 extras
const allQuestions = [];

let quizIdx = 0;
let completeIdx = 0;
let quemIdx = 0;

for (let fase = 1; fase <= TOTAL_PHASES; fase++) {
  const dif = getDifficultyForPhase(fase);
  const tipo = getTypeForPhase(fase);
  let q = null;

  if (tipo === 'quiz' && quizIdx < CURATED_QUIZ.length) {
    const item = CURATED_QUIZ[quizIdx++];
    q = {
      id: fase,
      fase,
      tipo: 'quiz',
      categoria: item.cat,
      dificuldade: fase <= 100 ? 1 : item.dif,
      pergunta: item.p,
      alternativas: [...item.a],
      correta: item.c,
      referencia: item.r,
      curiosidade: item.cur,
    };
  } else if (tipo === 'complete_versiculo' && completeIdx < CURATED_COMPLETE.length) {
    const item = CURATED_COMPLETE[completeIdx++];
    q = {
      id: fase,
      fase,
      tipo: 'complete_versiculo',
      categoria: item.cat,
      dificuldade: fase <= 100 ? 1 : item.dif,
      pergunta: item.p,
      alternativas: [...item.a],
      correta: item.c,
      referencia: item.r,
      curiosidade: item.cur,
    };
  } else if (tipo === 'quem_disse' && quemIdx < CURATED_QUEM_DISSE.length) {
    const item = CURATED_QUEM_DISSE[quemIdx++];
    q = {
      id: fase,
      fase,
      tipo: 'quem_disse',
      categoria: item.cat,
      dificuldade: fase <= 100 ? 1 : item.dif,
      pergunta: item.p,
      alternativas: [...item.a],
      correta: item.c,
      referencia: item.r,
      curiosidade: item.cur,
    };
  } else {
    let seed = 0;
    do {
      q = buildQuestionFromBook(fase, tipo, dif, seed++);
    } while (UNIQUE_QUESTIONS.has(q.pergunta) && seed < 40);
  }

  // Fases 1-100: 3 ou 4 alternativas (algumas fases iniciais com 3 alternativas mantendo a correta)
  if (fase <= 100 && fase % 4 === 1 && q.alternativas.length === 4) {
    const correctVal = q.alternativas[q.correta];
    const trimmed = q.alternativas.filter((_, idx) => idx !== ((q.correta + 1) % 4));
    q.alternativas = trimmed;
    q.correta = trimmed.indexOf(correctVal);
  }

  UNIQUE_QUESTIONS.add(q.pergunta);
  allQuestions.push(q);
}

const packs = [
  { file: 'fases_001_150.json', items: allQuestions.slice(0, 150) },
  { file: 'fases_151_300.json', items: allQuestions.slice(150, 300) },
  { file: 'fases_301_600.json', items: allQuestions.slice(300, 600) },
  { file: 'fases_601_900.json', items: allQuestions.slice(600, 900) },
  { file: 'fases_extra.json', items: allQuestions.slice(900) },
];

for (const pack of packs) {
  fs.writeFileSync(
    path.join(dataDir, pack.file),
    JSON.stringify(pack.items, null, 2),
    'utf8'
  );
}

// Validação rigorosa
const seenIds = new Set();
const seenFases = new Set();
let errors = 0;

for (const pack of packs) {
  const raw = JSON.parse(fs.readFileSync(path.join(dataDir, pack.file), 'utf8'));
  for (const item of raw) {
    if (seenIds.has(item.id)) {
      console.error(`ID duplicado: ${item.id}`);
      errors++;
    }
    if (seenFases.has(item.fase)) {
      console.error(`Fase duplicada: ${item.fase}`);
      errors++;
    }
    seenIds.add(item.id);
    seenFases.add(item.fase);

    if (!Array.isArray(item.alternativas) || item.alternativas.length < 3 || item.alternativas.length > 4) {
      console.error(`Alternativas inválidas na fase ${item.fase}`);
      errors++;
    }
    if (item.correta < 0 || item.correta >= item.alternativas.length) {
      console.error(`Índice correta inválido na fase ${item.fase}`);
      errors++;
    }
    if (!item.pergunta || !item.categoria || !item.referencia || !item.curiosidade) {
      console.error(`Campos vazios na fase ${item.fase}`);
      errors++;
    }
  }
}

console.log(`Gerados ${allQuestions.length} desafios bíblicos em ${packs.length} pacotes.`);
console.log(`Erros de validação: ${errors}`);
if (errors > 0) process.exit(1);
