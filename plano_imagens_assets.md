# Plano de Imagens & Assets Visuais — **Bíblia: Desafio de Palavras**

O aplicativo já funciona **100% sem depender dessas imagens** (usando os SVGs integrados como fallback). Assim que a cota de geração de imagens resetar ou você gerar externamente, basta salvar os arquivos nos caminhos exatos abaixo que o app carrega automaticamente sem precisar alterar código.

---

## 1. Loja (Google Play Console)
| Arquivo | Dimensão | Descrição / Prompt Sugerido |
| :--- | :--- | :--- |
| `playstore-icon-512.png` | `512 × 512` (PNG) | Ícone de jogo mobile casual: Bíblia aberta com bordas douradas, luz celestial quente e pequena coroa real dourada ao centro, fundo escuro índigo-roxo com brilho dourado, estilo 3D cartoon polido, sem texto. |
| `playstore-banner-1024x500.png` | `1024 × 500` (PNG/JPG) | Arte promocional horizontal com o mascote Leãozinho com coroa dourada, pergaminhos e templos antigos ao fundo, paleta ouro e azul-noite, espaço limpo à esquerda para título. |

---

## 2. Mascote do Jogo (Substitui o SVG automaticamente)
| Arquivo | Dimensão | Onde o App Carrega | Prompt Sugerido |
| :--- | :--- | :--- | :--- |
| `public/assets/mascot.png` | `512 × 512` (PNG fundo transparente) | `src/components/LionMascot.tsx` (`./assets/mascot.png`) | Cute 3D cartoon lion cub mascot wearing a tiny golden crown, warm golden fur, big expressive glossy eyes, friendly smile, standing pose, Pixar/mobile game style, transparent background, centered, no text. |

---

## 3. Fundos das Fases (`public/assets/scenes/`)
Proporção recomendada: **vertical `720 × 1280` (9:16)**, estilo pintura cartoon / aquarela quente, sem texto.

| Arquivo | Cena | Prompt Sugerido |
| :--- | :--- | :--- |
| `public/assets/scenes/scene_0.jpg` | Rio Jordão (Batismo) | Stylized warm cartoon illustration of Jesus in white robe with red sash standing in calm Jordan River surrounded by lush green trees and golden sunbeams, peaceful atmosphere, vertical 9:16, no text. |
| `public/assets/scenes/scene_1.jpg` | Sermão no Monte | Stylized warm cartoon illustration of Jesus teaching on a sunlit olive hill overlooking Galilee, golden hour sky, soft clouds, peaceful storybook mobile game art, vertical 9:16, no text. |
| `public/assets/scenes/scene_2.jpg` | Templo e Escrituras | Stylized warm cartoon illustration of an ancient stone room with tall arched window pouring golden light onto a wooden table with an open Bible, peaceful atmosphere, vertical 9:16, no text. |
| `public/assets/scenes/scene_3.jpg` | Jardim da Criação | Stylized warm cartoon illustration of the Garden of Eden with a lush Tree of Life, golden fruits, gentle river and soft rainbow in the sky, mobile game background, vertical 9:16, no text. |
| `public/assets/scenes/scene_4.jpg` | Mar da Galileia | Stylized cartoon illustration of a wooden fishing boat on calm starry Sea of Galilee at twilight with warm lantern glow, peaceful mobile game art, vertical 9:16, no text. |
| `public/assets/scenes/scene_5.jpg` | Comunhão / Ceia | Stylized warm cartoon illustration of a candlelit stone room with an arched window, wooden table with bread and golden chalice, warm peaceful glow, vertical 9:16, no text. |

---

## 4. Mapas Ilustrados "O Caminho" (`public/assets/maps/`)
Proporção exata recomendada: **vertical `800 × 1800` (proporção `400:900`)**, estilo mapa ilustrado de pergaminho em vista isométrica superior, sem textos e sem números.

| Arquivo | Capítulo | Cidades / Marcos (de baixo para cima) |
| :--- | :--- | :--- |
| `public/assets/maps/mapa_1.jpg` | Mapa I — Caminhos de Jesus | Belém → Nazaré → Rio Jordão → Deserto → Caná → Cafarnaum → Mar da Galileia → Samaria → Betânia → Jerusalém |
| `public/assets/maps/mapa_2.jpg` | Mapa II — Viagens dos Apóstolos | Jope → Damasco → Antioquia → Chipre (ilha) → Listra → Filipos → Atenas → Corinto → Éfeso → Roma (Coliseu) |
| `public/assets/maps/mapa_3.jpg` | Mapa III — Patriarcas e Profetas | Éden → Ur → Egito → Mar Vermelho → Monte Sinai → Jericó → Siló → Hebrom → Monte Carmelo → Babilônia |

*(Após colocar `mapa_1..3.jpg`, basta ajustar os `xPct` e `yPct` em `src/data/journeyMapData.ts` se quiser alinhar algum pino milimetricamente sobre os prédios da imagem gerada.)*
