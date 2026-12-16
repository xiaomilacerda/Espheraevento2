## Atualização do acervo — 19/11/2026

Após autorização expressa do usuário para utilização dos arquivos Drive enviados, quatro fotografias reais do Esphera foram selecionadas, convertidas em WebP sem metadados EXIF e armazenadas localmente em `public/photography`:

| Uso | Arquivo local | Origem Drive | Peso |
|---|---|---|---|
| Cerimônia de casamento | `casamento-cerimonia.webp` | `Foto-460.jpg` | 141 KB |
| Gastronomia e carnes na brasa | `gastronomia-churrasco.webp` | `IMG_8052.jpg` | 226 KB |
| Preparação gastronômica | `gastronomia-parrilla.webp` | `IMG_8041.jpg` | 156 KB |
| Espaço externo de convivência | `ambiente-convivencia.webp` | `IMG_7972.JPG` | 870 KB |

A aplicação agora usa essas fotografias no card de Casamentos, seção Gastronomia, Manifesto, prévia da Galeria, galeria completa e páginas internas correspondentes. Nenhum componente aponta diretamente para o Drive, e os arquivos originais grandes não foram incluídos no repositório. O proprietário do projeto deverá confirmar com o cliente eventuais créditos, contratos de fotógrafo e autorizações de retratados aplicáveis à publicidade definitiva.

As fotos aéreas e do domo vindas do Guia do Hóspede e do Airbnb continuam provisoriamente hospedadas externamente; substituir pelos originais do empreendimento quando disponíveis.

---

# Curadoria de fotos — Esphera Glamping Eventos

Esta versão usa somente fotografias atribuídas ao próprio Esphera. Não utiliza imagens de outros empreendimentos ou imagens geradas por IA.

## Fontes públicas utilizadas

Vista aérea: https://guiaespheraglamping.com.br/imagens-galeria/galeria-esphera-onix/DJI_20240812164228_0150_D.jpeg
- Publicada no Guia do Hóspede Esphera; domo claro em deck, gramado e árvores.
- Aplicada no hero, na homepage e na galeria.

Domo e ofurô: https://a0.muscache.com/im/pictures/prohost-api/Hosting-976263841804448102/original/eea99405-507a-4d9d-9707-27584664ef08.jpeg
- Fonte: anúncio Esphera Ar no Airbnb, https://www.airbnb.com.br/rooms/976263841804448102
- Usada em O espaço, retiros e galeria.
- IMPORTANTE: a imagem fica hospedada em domínio de terceiro. Solicitar o original autorizado e substituir o hotlink antes da publicação oficial.

Quatro fotos do acervo institucional de eventos:
https://espheraglamping.com.br/nossas-experiencias/eventos/
- Nomes: eventos-1.webp, eventos-2.webp, eventos-3.webp e eventos-4.webp.
- URLs no diretório https://espheraglamping.com.br/wp-content/uploads/2025/07/
- As quatro imagens não foram auditadas individualmente nesta revisão. Evitar legendas específicas não verificadas.

## Google Drive do cliente

Pasta: https://drive.google.com/drive/folders/1uy2X29drqZpsO9MLrLwv5QiRKb_ih5ox

Foram listados até 1000 arquivos JPEG e inspecionada visualmente uma amostra de 19 arquivos. A maioria da amostra registra convidados identificáveis em cerimônia, recepção, retratos e pista. Essas imagens não foram incluídas no site por precisarem de seleção editorial, confirmação de uso comercial e hospedagem estável. Foto-460.jpg retrata uma cerimônia ao pôr do sol e é boa candidata para a página de casamentos após autorização.

Nunca inserir links privados ou temporários do Drive como fonte direta das imagens da página.

## Ajustes desta revisão

- Barra de agendamento oculta em áreas de contato e no CTA final, além de teclado, menu e rodapé.
- Galeria da homepage usa rolagem lateral manual no celular e grade no desktop.
- Etapas comerciais com cards menores.
- Foto de domo real na seção de arquitetura.
- Espaços entre ambientes e gastronomia reduzidos.
- Foto diferente no card de reuniões.
- Imagens oficiais podem usar otimização responsiva Next.js.
- Sourcemaps de produção desativados e erro TypeScript passa a bloquear o build.

## Pendências de lançamento

1. Confirmar permissões de uso e obter arquivos originais para fotos do Guia do Hóspede e Airbnb.
2. Selecionar fotos com autorização para casamentos e eventos corporativos.
3. Otimizar e hospedar arquivos no projeto ou CDN sob controle do cliente.
4. Revisar textos alternativos conforme cada foto definitiva.
5. Validar licença e integrar fontes oficiais Gaze e Galano.
6. Aprovar política de privacidade, domínio definitivo e informações comerciais.
7. Repetir testes de mobile, SEO e carregamento de mídia no ambiente de produção.
