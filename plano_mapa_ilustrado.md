# Plano de Refinamento do Mapa ("O Caminho") — Alinhamento com Cenários e Imagens

## Diagnóstico
No print do concorrente, o grande diferencial visual do mapa é que **cada pino numerado (`1, 2, 3...`) está perfeitamente alinhado em cima de um cenário real desenhado no mapa** (ex.: ilha no meio do mar para *Chipre*, templo com colunas para *Antioquia* e *Éfeso*, Coliseu para *Roma*, ponte e muralhas para *Jerusalém*), e a trilha pontilhada liga exatamente esses marcos.

Para alcançar esse mesmo nível no **Bíblia: Desafio de Palavras**, precisamos de:
1. **Sistema de coordenadas proporcional (`aspect-ratio` fixo)** — garantindo que pinos, trilha e cenários nunca saiam do lugar em celulares de tamanhos diferentes.
2. **Cenários alinhados às coordenadas `(x, y)` de cada cidade** — tanto com arte ilustrada (`.jpg`/`.webp` em `public/assets/maps/`) quanto com marcos arquitetônicos vetoriais integrados enquanto as imagens finais não entram.

---

## Etapa M1 — Sistema de Coordenadas Proporcional (`JourneyMapModal.tsx`)
* **Problema atual:** O mapa usa altura fixa (`940px`) com largura variável (`100%`), o que estica/achata o fundo dependendo da largura do celular e pode desalinhar os pinos em relação aos elementos do fundo.
* **Solução:**
  * Usar um container com **proporção fixa** (ex.: `viewBox="0 0 400 900"` e `aspect-ratio: 400 / 900` no container interno) e converter todas as posições das cidades em **porcentagem `(x%, y%)`**.
  * Assim, tanto uma imagem `.jpg` de fundo quanto o SVG da trilha e os botões HTML das cidades ficam **100% travados nos mesmos pontos** em qualquer tela.

## Etapa M2 — Cenários Arquitetônicos Alinhados por Cidade (`journeyMapData.ts` + `MapLandmark.tsx`)
* Associar a cada uma das 30 cidades um **tipo de marco visual** (`landmarkType`) desenhado exatamente na mesma coordenada `(x%, y%)`:
  * `temple` (templo com colunas — ex.: *Jerusalém*, *Antioquia*, *Éfeso*, *Atenas*)
  * `island` (ilha cercada por água — ex.: *Chipre*, *Mar da Galileia*)
  * `walled_city` (cidade murada/portão — ex.: *Damasco*, *Jericó*, *Babilônia*, *Jope*)
  * `colosseum` (arena/arcos romanos — ex.: *Roma*)
  * `village` (casinhas/vila — ex.: *Belém*, *Nazaré*, *Caná*, *Samaria*, *Betânia*)
  * `mountain` / `desert` / `river` (monte, oásis, rio — ex.: *Rio Jordão*, *Deserto da Judeia*, *Monte Sinai*, *Monte Carmelo*, *Mar Vermelho*)
* Posicionar o pino numerado **exatamente no topo/centro da construção** e a etiqueta com o nome logo abaixo.

## Etapa M3 — Suporte Pronto para Imagens Ilustradas (`public/assets/maps/`)
* Configurar o carregamento automático de imagens de alta definição:
  * `public/assets/maps/mapa_1.jpg` (Mapa I — Caminhos de Jesus)
  * `public/assets/maps/mapa_2.jpg` (Mapa II — Viagens dos Apóstolos)
  * `public/assets/maps/mapa_3.jpg` (Mapa III — Patriarcas e Profetas)
* **Modo Híbrido Inteligente:**
  * Se `mapa_X.jpg` existir na pasta `public/assets/maps/`, ele é exibido como fundo principal (`object-fit: cover`) com a trilha e pinos calibrados por cima.
  * Se ainda não existir, o mapa vetorial com os marcos arquitetônicos alinhados assume automaticamente (sem erro nem imagem quebrada).
* **Guia de geração externa das imagens:** Ao gerar `mapa_1.jpg`, `mapa_2.jpg` e `mapa_3.jpg` (ex.: Midjourney/ChatGPT/Gemini quando cota voltar), usar proporção `9:20` vertical estilo *"top-down isometric illustrated parchment biblical map, warm watercolor and ink, Mediterranean sea, ancient cities, no text, no numbers"*, e depois ajustar apenas os `(x%, y%)` em `journeyMapData.ts` para casar com os prédios da imagem.

## Etapa M4 — Interatividade e Acabamento de Jogo
* **Auto-scroll ao abrir o mapa:** Rolar suavemente até a cidade atual (`scrollIntoView({ block: 'center' })`) para o jogador ver logo onde parou.
* **Botão flutuante no canto inferior direito** (igual ao print do concorrente) para ir direto à fase atual sem precisar rolar o mapa.
* **Preview ao tocar em qualquer cidade desbloqueada:** Mostrar mini-card com o resumo bíblico da cidade (`subtitle`) e quantas fases daquela cidade já foram concluídas (`ex.: 18/30 fases`).
