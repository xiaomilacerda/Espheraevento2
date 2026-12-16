# Esphera Eventos — checklist de lançamento, SEO e GEO
Atualizado em 23/11/2026. Sem alterações automáticas em DNS, Search Console ou contas comerciais.

## 1. Bloqueio de lançamento que exige ação externa
O projeto Vercel `espheraglamping` tinha, na última inspeção, apenas `espheraglamping.vercel.app` como domínio vinculado. O domínio escolhido `eventos.espheraglamping.com.br` não estava conectado, e a auditoria externa teve falha de acesso a esse endereço. **Não habilite indexação antes de validar o subdomínio.**

1. No projeto Vercel correto, adicione `eventos.espheraglamping.com.br` em Settings → Domains.
2. Configure o DNS solicitado pela Vercel no provedor autorizado do domínio. Não substitua registros existentes sem verificar seu uso.
3. Confirme HTTPS, certificado e acesso público à home e às principais páginas com HTTP 200 no endereço definitivo, inclusive em janela anônima.
4. Só após isso, configure as variáveis de ambiente de **Production**:
   - `NEXT_PUBLIC_SITE_URL=https://eventos.espheraglamping.com.br`
   - `NEXT_PUBLIC_ENABLE_INDEXING=true`
5. Faça novo deploy de produção. Confira HTML e respostas para os dois hosts, especialmente a diretiva `noindex` e `X-Robots-Tag`, o canonical e o sitemap.
6. Após estabilidade, configure redirecionamento permanente do subdomínio `.vercel.app` para o domínio definitivo, se for adequado ao fluxo de preview. Não redirecione antes de a URL final estar funcional.

### Comportamento intencional antes do lançamento
Na prévia, o `robots.txt` permite leitura para que os rastreadores possam observar a **meta `noindex`**. O sitemap fica vazio e as páginas permanecem fora do índice. A URL canônica usa a prévia, evitando apontar para um host desconectado. Isso não é um problema a corrigir enquanto o domínio principal não estiver pronto.

## 2. Verificação de indexabilidade e SEO
- Abra `https://eventos.espheraglamping.com.br/robots.txt` e `/sitemap.xml`; confira se as URLs e regras são as do domínio final.
- Na home, Casamentos, Corporativos e Celebrações, confira title, description, canonical absoluto, Open Graph e Twitter Cards. O sitemap não deve listar URLs `.vercel.app`.
- Verifique respostas com navegador comum e Googlebot; investigue bloqueio por CDN, SSO, cabeçalhos, redirecionamento em loop ou erros 5xx.
- Cadastre/verifique a propriedade no Google Search Console e envie o sitemap do domínio definitivo.
- Inspecione as URLs prioritárias pelo Search Console e solicite indexação após os testes; envio de sitemap **não garante** indexação.
- Revise o JSON-LD LocalBusiness e EventVenue conforme dados reais e visíveis; não invente avaliações, capacidade, preço ou redes sociais.

## 3. Qualidade visual e desempenho
- Conferir iPhone 15 Pro Max, Android 360/390/430 px, tablet, 1366 e 1920 px. Revisar menu, hero, cards, gastronomia, galeria, formulário e barra fixa.
- Validar contraste WCAG 2.2 AA, foco de teclado, redução de animação e alvos clicáveis.
- Testar carga das imagens externas. Migrar para `/public` somente com arquivos **autorizados pelo titular**; manter créditos e licenças.
- Solicitar à marca arquivos licenciados das fontes oficiais e de uma imagem OG 1200×630, preferencialmente fotografia real com composição e assinatura adequadas.
- Medir Lighthouse/PageSpeed no ambiente definitivo e trabalhar até atingir LCP ≤ 2,5s, INP ≤ 200ms e CLS ≤ 0,1 no percentil 75 quando houver dados reais. Não afirmar métricas sem medir.

## 4. Conversões e medição
- O botão WhatsApp prepara mensagem, mas **não registra lead automaticamente**. O Google Forms oficial continua como alternativa para captar solicitações.
- Para integrar GA4, Search Console, Meta Pixel e eventos de conversão, primeiro obter IDs e permissões **pelas interfaces oficiais**, revisar privacidade/consentimento e definir ferramenta.
- Diferenciar clique no WhatsApp de mensagem realmente enviada e solicitação de visita confirmada.
- Validar política de privacidade definitiva com identificação do controlador, bases legais e fornecedores reais antes de lançamento.

## 5. Presença comercial e GEO
- Fortalecer Google Business Profile, citações locais e parcerias com cerimonialistas, fotógrafos e fornecedores por meio de relacionamentos reais, sem comprar links.
- Inserir perfis sociais somente quando contas e URLs oficiais forem confirmadas.
- SPF/DMARC são registros do serviço de e-mail; não são alterações no código do site.
- Não há necessidade de `llms.txt` para aparecer em AI Overviews do Google. Conteúdo factual, HTML indexável e estrutura coerente são mais importantes. Decidir separadamente sobre bots de busca em IA e treinamento de modelos (por exemplo `OAI-SearchBot` vs `GPTBot`) antes de criar restrições.
- Revise capacidade, estacionamento, acessibilidade, clima, períodos e regras de exclusividade diretamente com o André antes de publicar promessas específicas.

## Fontes de referência
- Google Search Central — https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google AI features — https://developers.google.com/search/docs/appearance/ai-features
- Next.js Metadata — https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Core Web Vitals — https://web.dev/articles/vitals
- W3C WCAG 2.2 — https://www.w3.org/TR/WCAG22/
