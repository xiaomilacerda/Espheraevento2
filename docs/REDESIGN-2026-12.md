# Redesign do Esphera — dezembro de 2026

Referência principal: Era Résidence (era-residence.com), percorrido inteiro no computador e no celular.
A composição é própria do Esphera. Textos, SEO, rotas e formulário continuam os mesmos.

## O que o Era faz e como isso virou decisão aqui

| Observado no Era | Decisão no Esphera |
| --- | --- |
| O título ocupa o céu da foto e o prédio fica inteiro embaixo, sem véu escuro | Abertura com o domo e o ofurô ao entardecer. O título ocupa o céu e nada cobre o domo |
| O celular tem enquadramento próprio | Arquivo vertical exclusivo (`public/abertura/domo-ofuro-vertical.webp`), com domo, deck e casal visíveis |
| Arcos sobem sobre a foto fixa para trocar de seção | Movimento inverso e próprio da marca: a foto se recolhe até virar um domo geodésico, com a malha desenhada por cima |
| Títulos enormes, texto pequeno e estreito, quase nada entre os dois | Escala com dois extremos. Saíram cartões, sombras, cantos arredondados e etiquetas em caixa-alta |
| Campos inteiros de cor se alternam com fotos | Areia, azul-noite, vinho e sálvia do manual da marca, um por assunto |
| Fotos de tamanhos muito diferentes, encostando nas bordas | Cada foto aparece na proporção em que funciona. Nada de grade uniforme |
| Uma lista grande troca a foto de fundo | Tipos de eventos: no computador, cada nome acende a sua fotografia |
| A navegação quase some durante a leitura | O cabeçalho sai ao descer e volta ao subir |
| O telefone vira elemento gráfico no encerramento | O WhatsApp comercial abre o rodapé em corpo grande |

## Papel das fotografias

As escolhas, proporções e pontos focais (computador e celular) ficam em `src/lib/artDirection.ts`.

- **Abrem página ou seção:** domo com ofurô, casal caminhando até o domo, domos ao entardecer, vista aérea com pessoas, estrutura geodésica com o assador, arranjos com luminárias.
- **Apresentam o espaço:** sala com samambaias, sede com luminárias, domos com cavaleiros, confraternização vista do alto.
- **Detalhe e respiro:** taça junto ao fogo, altar, mesa posta, dança das crianças.
- **Galerias:** todas as demais, em fileiras completas calculadas pela proporção real de cada foto.

## Tratamento de imagem

`domo-ofuro-vertical.webp` nasceu de `06-esphera-domo-ofuro-por-do-sol.webp`. O céu foi prolongado para cima e o gramado para baixo, para caber em telas em pé. O domo, o deck e as pessoas não foram alterados.

## Onde mexer

- Trocar a foto de uma página: `PAGE_ART` em `src/lib/artDirection.ts`.
- Adicionar fotos novas: colocar em `public/`, incluir em `photoCatalog.ts` e registrar largura, altura e cor em `src/lib/photoMeta.ts`.
- Cores, tipografia e espaçamentos: variáveis no início de `src/styles/tailwind.css`.
- Fontes: Fraunces e Plus Jakarta Sans continuam como substitutas de Gaze e Galano, agora servidas pelo próprio projeto (`src/fonts`). Ao receber as oficiais, trocar os arquivos e o bloco `localFont` em `src/app/layout.tsx`.
