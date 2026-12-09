# Plano de Continuação — Imagens Pendentes (**Bíblia: Desafio de Palavras**)

Continuação do [plano_imagens_assets.md](./plano_imagens_assets.md).  
**Progresso atual:** 10 de 12 assets concluídos e salvos nas dimensões corretas.  
**Motivo da pausa:** Esgotamento da cota de geração de imagens (`429 RESOURCE_EXHAUSTED`, reset previsto em ~73h a partir de 09/12/2026) após concluir `scene_0.jpg` e `scene_3.jpg`.

---

## 1. Resumo do que já está pronto
- `playstore-icon-512.png` (`512 × 512` PNG)
- `playstore-banner-1024x500.png` (`1024 × 500` PNG)
- `public/assets/mascot.png` (`512 × 512` PNG com fundo transparente)
- `public/assets/scenes/scene_0.jpg` (`720 × 1280` JPG)
- `public/assets/scenes/scene_1.jpg` (`720 × 1280` JPG)
- `public/assets/scenes/scene_2.jpg` (`720 × 1280` JPG)
- `public/assets/scenes/scene_3.jpg` (`720 × 1280` JPG)
- `public/assets/scenes/scene_4.jpg` (`720 × 1280` JPG)
- `public/assets/maps/mapa_1.jpg` (`800 × 1800` JPG)
- `public/assets/maps/mapa_2.jpg` (`800 × 1800` JPG)

---

## 2. Itens Pendentes para Geração (2 arquivos)

### A. Fundo de Fase (`public/assets/scenes/`)
Proporção final: **`720 × 1280` (9:16, JPG)** — gerar em `9:16` e ajustar com `ImageOps.fit` para `720×1280`.

| Arquivo | Cena | Prompt Pronto |
| :--- | :--- | :--- |
| `public/assets/scenes/scene_5.jpg` | Comunhão / Ceia | `Stylized warm cartoon illustration of a candlelit stone room with an arched window, wooden table with bread and golden chalice, warm peaceful glow, vertical 9:16, no text.` |

### B. Mapa III (`public/assets/maps/mapa_3.jpg`)
Proporção final: **`800 × 1800` (400:900, JPG)** — gerar em `9:16` (ou proporção vertical máxima) e ajustar com `ImageOps.fit` para `800×1800`.

- **Capítulo:** Mapa III — Patriarcas e Profetas
- **Marcos (de baixo para cima):** Éden → Ur → Egito → Mar Vermelho → Monte Sinai → Jericó → Siló → Hebrom → Monte Carmelo → Babilônia
- **Prompt Pronto:**
  > `Top-down isometric illustrated parchment map for a mobile game, warm storybook watercolor/cartoon style, NO text, NO labels, NO numbers. Landmarks winding along a golden journey path from bottom to top: Garden of Eden (lush green paradise with river and trees) at the bottom → Ur (ancient mudbrick ziggurat) → Egypt (pyramids and Nile) → Red Sea (parted blue waters) → Mount Sinai (dramatic mountain peak) → Jericho (walled ancient city) → Shiloh (sacred tent/tabernacle) → Hebron (ancient hills and oaks) → Mount Carmel (green ridge overlooking sea) → Babylon (golden gate and hanging gardens) at the top.`

---

## 3. Passos para Retomar Quando a Cota Resetar (ou Gerar Externamente)

1. **Gerar as 2 imagens pendentes** usando os prompts da Seção 2 (em `9:16`, sem textos/números).
2. **Redimensionar e salvar** nos caminhos exatos:
   - `scene_5.jpg` → `720 × 1280` (JPG) em `public/assets/scenes/`
   - `mapa_3.jpg` → `800 × 1800` (JPG) em `public/assets/maps/`
3. **Ajuste fino opcional dos pinos dos mapas:**  
   Após conferir `mapa_1.jpg`, `mapa_2.jpg` e `mapa_3.jpg` no app, ajustar `xPct` e `yPct` em `src/data/journeyMapData.ts` caso algum pino precise de alinhamento milimétrico sobre os marcos ilustrados.
4. **Validação visual:**  
   Rodar o app localmente e verificar o carregamento do mascote, das 6 cenas e dos 3 mapas na jornada.
