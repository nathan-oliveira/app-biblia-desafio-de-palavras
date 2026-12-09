# Plano de Refinamento Visual e UX — **Bíblia: Desafio de Palavras**

## Diagnóstico
Todos os 5 pontos levantados fazem **total sentido** e resolvem exatamente o que separa uma interface funcional de um aplicativo com acabamento profissional de Play Store — **sem remover nenhum anúncio**, apenas integrando os gatilhos de forma mais limpa e natural.

---

## 1. Contraste e Legibilidade (`src/styles/app.css`)
* **Problema:** Textos secundários em cinza/marrom claro (`--text-muted: #695440`) sobre fundo creme translúcido perdem contraste em frases como `"235 pts • faltam 98 pts"`.
* **Solução:**
  * Escurecer `--text-muted` no Modo Claro para `#4a3828` (contraste AA/AAA confortável, ótimo para público 40+/60+).
  * Aumentar levemente o contraste do Modo Escuro (`--text-muted: #c7bfd6`) e usar `font-weight: 500` nos subtítulos.

## 2. Hierarquia Visual na Home (`HomeScreen.tsx` + `app.css`)
* **Problema:** Muitas caixas, pílulas e botões com peso parecido competem pela atenção.
* **Solução:**
  * Substituir as 3 pílulas com borda (`Fase`, `Precisão`, `Sequência`) dentro do card da patente por uma **barra de métricas limpa** (sem caixinhas individuais, apenas divisores verticais sutis).
  * Dar **hierarquia clara ao CTA Principal** (*Jogar Fase X* maior e com mais destaque) e deixar os cards secundários (*Desafio Diário* e *Presente*) mais discretos e compactos.

## 3. Enquadramento e Espaço na Tela de Quiz (`QuizScreen.tsx` + `app.css`)
* **Problema:** Na tela de jogo sobra um espaço vazio na parte inferior e o fundo ilustrado fica apagado/cortado atrás dos cards.
* **Solução:**
  * Organizar `.app-container.quiz-mode` com distribuição vertical equilibrada (`flex: 1` no bloco da pergunta/alternativas e **dock de ajudas ancorado na base** com margem segura, eliminando espaços mortos ou barras soltas).
  * Ajustar o *scrim* (véu) de fundo para valorizar mais o topo e a base da ilustração sem prejudicar a leitura da pergunta.

## 4. Idioma e Integração dos Badges de Ajuda (`JourneyMapModal.tsx` + `QuizScreen.tsx`)
* **Problema:** `"CONTINUE AQUI"` em inglês no mapa e selos `"Anúncio"` soltos flutuando em cima da quina dos botões `50/50` e `Pular`.
* **Solução:**
  * Padronizar o marcador do mapa para **`CONTINUAR AQUI`** (100% português).
  * **Manter os anúncios funcionando exatamente iguais**, mas substituir o selo flutuante solto no canto por um **sub-rótulo integrado dentro do próprio botão** com ícone discreto de vídeo (`<Film size={12} />` + `"Liberar"` ou apenas o ícone + `"Vídeo"` / `"20m"` / `"x1"`), deixando o visual limpo e sem parecer propaganda agressiva.

## 5. Padronização de Sombras e Bordas (`app.css`)
* **Problema:** Sombras pesadas e bordas duplas/claras dão aspecto de "template".
* **Solução:**
  * Unificar em **2 níveis limpos de elevação**: sombra difusa suave nos cards (`0 4px 16px rgba(...)`) e borda única fina sem relevo exagerado nos botões.

---

## Ordem de Execução
1. **Etapa R1:** Atualizar tokens de contraste, elevação, métricas sem borda e layout flex do Quiz em `src/styles/app.css` e `BiblicalBackdrop.tsx`.
2. **Etapa R2:** Ajustar `HomeScreen.tsx` (hierarquia limpa) e `JourneyMapModal.tsx` (`CONTINUAR AQUI`).
3. **Etapa R3:** Integrar os rótulos de ajuda dentro dos botões em `QuizScreen.tsx` (sem selo solto no topo e sem texto `"Anúncio"` gritando) e ancorar o dock na base.
4. **Etapa R4:** Rodar `npm run build` + `npx cap sync` e atualizar `plano_de_execucao_historico_chat.md`.
