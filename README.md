# Esphera Glamping Eventos

## Abrir esta versão

**No Mac:** duplo clique em `Abrir site no Mac.command`. Na primeira vez ele baixa os componentes, prepara o site e abre o navegador. A janela mostra também o endereço para abrir no celular, no mesmo Wi-Fi. É preciso ter o [Node.js LTS](https://nodejs.org/pt) instalado. Se o macOS bloquear o arquivo, vá em Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim.

**Pelo terminal, em qualquer sistema (Node 20 ou mais novo):**

```bash
npm install
npm run build
npm run serve -- -p 4028
```

Depois abra http://localhost:4028. Na Vercel ou na Rocket, o projeto sobe como antes, sem passo novo.

As decisões visuais deste redesign estão em `docs/REDESIGN-2026-12.md`.

Site de apresentação e captação de propostas para eventos no Esphera Glamping, Gravataí, RS. Base visual criada na Rocket.new, ampliada com conteúdo editorial, páginas temáticas, SEO e funcionalidades recuperadas do projeto anterior `xiaomilacerda/criacao-site-esphera-gl`.

## Páginas

- Home: `/`
- Casamentos e mini weddings: `/casamentos`
- Eventos corporativos: `/eventos-corporativos`
- Reuniões empresariais: `/reunioes-empresariais`
- Retiros corporativos: `/retiros-corporativos`
- Aniversários: `/aniversarios`
- Cerimonialistas: `/cerimonialistas`
- Espaço: `/o-espaco`
- Gastronomia: `/gastronomia`
- Galeria: `/galeria`
- Agendamento e proposta: `/agendar-visita`
- Privacidade: `/politica-de-privacidade`

## Desenvolvimento

```bash
npm install
npm run dev
npm run type-check
npm run build
```

Aplicação Next.js 15 (App Router), React 19, TypeScript e Tailwind. Arquivos em `src/app`, componentes reutilizáveis em `src/components`, conteúdo de serviços em `src/lib/experiences.ts`.

## Ambiente e indexação

Criar `.env.local` a partir de `.env.example` com o endereço real do ambiente. Não adicionar segredos ao repositório Git.

- `NEXT_PUBLIC_SITE_URL`: URL completa da implantação do site de eventos.
- `NEXT_PUBLIC_ENABLE_INDEXING`: deixar **false** em desenvolvimento e prévias.
- Só configurar **true** com domínio final aprovado, conteúdo e política validados. O código impede a indexação de localhost, Vercel preview e Rocket preview mesmo se marcado true.

O domínio final ainda precisa ser decidido entre um subdomínio de eventos e uma instalação no caminho `/eventos` do site institucional. A opção por caminho exige configuração específica de `basePath`, rotas e canonicals, além deste projeto.

## Contato comercial

- WhatsApp: `+55 51 99296-4192`
- Formulário oficial: https://forms.gle/UuJibXZXSdTA6itW9
- Endereço: Estrada do Gravatá, 4800, Barro Vermelho, Gravataí, RS.
- Atendimento humano: segunda a sexta, 14h–18h.

O formulário guiado monta texto no próprio navegador, **não envia automaticamente leads**, não confirma datas nem reserva serviços.

## Mídia e identidade visual — pendências de lançamento

A identidade segue as referências de cor do manual Esphera: `#E9DCCD`, `#BE8B60`, `#613A43`, `#849974`, `#36384C`. As fontes de produção e logotipo oficial **ainda precisam ser entregues/licenciados e integrados**. Fontes temporárias: Fraunces e Plus Jakarta Sans, servidas pelo próprio projeto em `src/fonts`.

As imagens anteriores de bancos de imagens foram substituídas, em caráter provisório, por quatro URLs de fotografias publicadas no domínio institucional do próprio Esphera, originalmente presentes no projeto anterior. **Esta substituição não equivale à confirmação de conteúdo visual, disponibilidade nem direitos de uso para todos os fins.** A curadoria final das fotos reais enviadas no Google Drive/iCloud deve ocorrer antes do lançamento. Fazer download autorizado, otimizar para WebP/AVIF e hospedar no próprio projeto; revisar alt texts conforme imagem efetiva.

Não publicar preços, capacidade, avaliações, comissões, datas disponíveis, serviços incluídos ou regras de hospedagem sem validação do Esphera.

O documento `docs/INTEGRACAO-ESPHERA.md` registra decisões e pendências.

## Testes de aceite

- Validar `npm run type-check` e `npm run build`.
- Abrir as 12 páginas em mobile e desktop, conferindo menus, CTAs e contrastes.
- Testar WhatsApp contextual, formulários e Google Maps.
- Revisar metadados, dados estruturados, privacidade, robots e sitemap.
- Conferir se nenhum placeholder ou imagem falsa permanece antes da indexação.
- Revisar permissões e chaves do ambiente: arquivos `.env` versionados devem ser removidos do histórico ou ter suas credenciais rotacionadas, caso tenham sido reais.

## Segurança

O `.env` que havia sido versionado pelo scaffolding Rocket foi removido do branch atual e incluído no `.gitignore`. **Remover o arquivo do último commit não apaga versões anteriores no histórico**; caso alguma chave real tenha sido usada, revogue-a/rotacione-a no provedor.


## Revisão de usabilidade mobile (18/11/2026)

- Menu mobile agora utiliza fundo sólido opaco, bloqueio de rolagem atrás do painel, Escape para fechar, controle de foco e navegação acessível até 1280 px.
- O cabeçalho muda para o fundo areia ao rolar e utiliza a marca vetorial realmente extraída da página 4 do manual de identidade fornecido, em versões claras e escuras.
- O manual confirma as cores hexadecimais da marca e a referência metálica Pantone **873 C** (não 874 C).
- Transparências Tailwind corrigidas nas definições de cor para que classes `text-.../90` e `bg-.../95` funcionem; cards de eventos receberam contrastes fortes e destino coerente.
- Barra de ações mobile é escondida ao chegar ao rodapé, durante edição de campos e quando o menu está aberto; respeita área segura do dispositivo.
- Imagens repetidas no bloco de espaço/gastronomia foram substituídas por composição editorial com informação factual e elementos da marca. A página de contato deixa de carregar a mesma imagem do hero ao fundo.
- Rodapé com fontes mobile maiores, contrastes e link de privacidade legível.

Os arquivos originais licenciados das fontes Gaze e Galano ainda **não** foram integrados; a aplicação mantém fontes substitutas. O logo vetorial foi derivado de desenho de marca no PDF enviado, e não de fontes licenciadas. Revisar o tamanho mínimo, o espaçamento de respiro e as variações em telas reais.

### Curadoria das fotos

A pasta de fotos enviada pelo Google Drive contém também fotografias com pessoas identificáveis durante eventos; uma amostra foi revisada, mas as imagens não foram publicadas aqui devido à necessidade de seleção visual e autorização de uso comercial. O projeto continua usando provisoriamente quatro fotografias da galeria institucional do Esphera; evitar atribuir a elas eventos ou atividades não confirmados.
