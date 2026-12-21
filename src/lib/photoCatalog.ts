// Curadorias V2 + V3. Caminhos conferidos na árvore Git; um único catálogo.
export type GalleryPhoto = { src: string; label: string; alt: string; category: string };
export const CATEGORY_LABELS: Record<string,string> = {
  "casamentos": "Casamentos",
  "gastronomia": "Gastronomia",
  "o-espaco": "O Espaço",
  "celebracoes": "Celebrações",
  "cerimonialistas": "Cerimonialistas",
  "corporativos": "Corporativos · Ambientação",
  "retiros-reunioes": "Retiros e reuniões · Ambientação"
};
export const PHOTO_CATALOG: Record<string, GalleryPhoto[]> = {
  "casamentos": [
    {
      "src": "/casamentos/01-esphera-cerimonia-vista-geral.webp",
      "label": "Cerimônia vista geral",
      "alt": "Cerimônia vista geral no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/02-esphera-sede-decorada-recepcao.webp",
      "label": "Sede decorada recepção",
      "alt": "Sede decorada recepção no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/04-esphera-outro-casal-cerimonia-oliveiras.webp",
      "label": "Outro casal cerimônia oliveiras",
      "alt": "Outro casal cerimônia oliveiras no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/13-esphera-detalhe-aliancas.webp",
      "label": "Detalhe alianças",
      "alt": "Detalhe alianças no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/05-esphera-noivos-celebrando-na-festa.webp",
      "label": "Noivos celebrando na festa",
      "alt": "Noivos celebrando na festa no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/01-esphera-noivos-cerimonia-oliveiras.webp",
      "label": "Noivos cerimônia oliveiras",
      "alt": "Noivos cerimônia oliveiras no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/02-esphera-entrada-cerimonia.webp",
      "label": "Entrada cerimônia",
      "alt": "Entrada cerimônia no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/03-esphera-noivos-no-altar.webp",
      "label": "Noivos no altar",
      "alt": "Noivos no altar no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/03-esphera-saida-dos-noivos-convidados.webp",
      "label": "Saída dos noivos convidados",
      "alt": "Saída dos noivos convidados no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/04-esphera-noiva-na-paisagem.webp",
      "label": "Noiva na paisagem",
      "alt": "Noiva na paisagem no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/05-esphera-casal-no-jardim.webp",
      "label": "Casal no jardim",
      "alt": "Casal no jardim no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/06-esphera-altar-e-decoracao-externa.webp",
      "label": "Altar e decoração externa",
      "alt": "Altar e decoração externa no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/06-esphera-votos-dos-noivos.webp",
      "label": "Votos dos noivos",
      "alt": "Votos dos noivos no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/07-esphera-arranjo-floral-mesa.webp",
      "label": "Arranjo floral mesa",
      "alt": "Arranjo floral mesa no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/07-esphera-danca-dos-noivos.webp",
      "label": "Dança dos noivos",
      "alt": "Dança dos noivos no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/08-esphera-casal-luzes-da-festa.webp",
      "label": "Casal luzes da festa",
      "alt": "Casal luzes da festa no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/08-esphera-estrutura-externa-cerimonia.webp",
      "label": "Estrutura externa cerimônia",
      "alt": "Estrutura externa cerimônia no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/09-esphera-cerimonia-entre-flores.webp",
      "label": "Cerimônia entre flores",
      "alt": "Cerimônia entre flores no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/09-esphera-mesa-de-doces-decorada.webp",
      "label": "Mesa de doces decorada",
      "alt": "Mesa de doces decorada no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/10-esphera-cadeiras-no-jardim.webp",
      "label": "Cadeiras no jardim",
      "alt": "Cadeiras no jardim no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/10-esphera-mesa-posta-e-flores.webp",
      "label": "Mesa posta e flores",
      "alt": "Mesa posta e flores no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/11-esphera-casal-no-campo.webp",
      "label": "Casal no campo",
      "alt": "Casal no campo no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/11-esphera-recepcao-mesas-e-arranjos.webp",
      "label": "Recepção mesas e arranjos",
      "alt": "Recepção mesas e arranjos no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/12-esphera-preparacao-da-noiva.webp",
      "label": "Preparação da noiva",
      "alt": "Preparação da noiva no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/12-esphera-saida-da-cerimonia.webp",
      "label": "Saída da cerimônia",
      "alt": "Saída da cerimônia no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/13-esphera-retrato-do-noivo.webp",
      "label": "Retrato do noivo",
      "alt": "Retrato do noivo no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/14-esphera-brinde-antes-da-cerimonia.webp",
      "label": "Brinde antes da cerimônia",
      "alt": "Brinde antes da cerimônia no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/14-esphera-retrato-preto-e-branco.webp",
      "label": "Retrato preto e branco",
      "alt": "Retrato preto e branco no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/15-esphera-noiva-com-amigas.webp",
      "label": "Noiva com amigas",
      "alt": "Noiva com amigas no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/15-esphera-noiva-paisagem-monocromatica.webp",
      "label": "Noiva paisagem monocromática",
      "alt": "Noiva paisagem monocromática no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/16-esphera-vestido-da-noiva.webp",
      "label": "Vestido da noiva",
      "alt": "Vestido da noiva no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/17-esphera-retrato-noiva-jardim.webp",
      "label": "Retrato noiva jardim",
      "alt": "Retrato noiva jardim no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/18-esphera-noiva-com-buque.webp",
      "label": "Noiva com buquê",
      "alt": "Noiva com buquê no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/19-esphera-entrada-dos-familiares.webp",
      "label": "Entrada dos familiares",
      "alt": "Entrada dos familiares no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/20-esphera-chegada-da-noiva.webp",
      "label": "Chegada da noiva",
      "alt": "Chegada da noiva no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/21-esphera-entrada-da-noiva.webp",
      "label": "Entrada da noiva",
      "alt": "Entrada da noiva no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/22-esphera-abraco-na-cerimonia.webp",
      "label": "Abraço na cerimônia",
      "alt": "Abraço na cerimônia no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/23-esphera-noivos-caminhando-no-jardim.webp",
      "label": "Noivos caminhando no jardim",
      "alt": "Noivos caminhando no jardim no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/24-esphera-convidados-na-cerimonia.webp",
      "label": "Convidados na cerimônia",
      "alt": "Convidados na cerimônia no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/25-esphera-olhares-dos-noivos.webp",
      "label": "Olhares dos noivos",
      "alt": "Olhares dos noivos no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/26-esphera-momento-em-familia.webp",
      "label": "Momento em família",
      "alt": "Momento em família no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/27-esphera-cerimonia-com-celebrante.webp",
      "label": "Cerimônia com celebrante",
      "alt": "Cerimônia com celebrante no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/28-esphera-emocao-dos-convidados.webp",
      "label": "Emoção dos convidados",
      "alt": "Emoção dos convidados no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/29-esphera-beijo-dos-noivos.webp",
      "label": "Beijo dos noivos",
      "alt": "Beijo dos noivos no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/30-esphera-noivos-e-padrinhos.webp",
      "label": "Noivos e padrinhos",
      "alt": "Noivos e padrinhos no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/31-esphera-noiva-e-amigas-na-festa.webp",
      "label": "Noiva e amigas na festa",
      "alt": "Noiva e amigas na festa no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/32-esphera-pista-de-danca.webp",
      "label": "Pista de dança",
      "alt": "Pista de dança no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/33-esphera-musica-ao-vivo-na-recepcao.webp",
      "label": "Música ao vivo na recepção",
      "alt": "Música ao vivo na recepção no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/34-esphera-noivos-com-convidados.webp",
      "label": "Noivos com convidados",
      "alt": "Noivos com convidados no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/35-esphera-lembrancas-da-celebracao.webp",
      "label": "Lembranças da celebração",
      "alt": "Lembranças da celebração no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/andre-0056-noivos-no-campo.jpg",
      "label": "Noivos no campo",
      "alt": "Noivos no campo no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/andre-0057-noiva-com-vestido-no-campo.jpg",
      "label": "Noiva com vestido no campo",
      "alt": "Noiva com vestido no campo no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/andre-0064-maos-dos-noivos-na-festa.jpg",
      "label": "Mãos dos noivos sob as luzes da festa",
      "alt": "Mãos dos noivos sob as luzes da festa no Esphera Glamping",
      "category": "casamentos"
    },
    {
      "src": "/casamentos/andre-danca.jpg",
      "label": "Noivos celebrando na festa",
      "alt": "Noivos dançando sob as luzes da festa no Esphera Glamping",
      "category": "casamentos"
    }
  ],
  "gastronomia": [
    {
      "src": "/gastronomia/01-esphera-assador-na-parrilla.webp",
      "label": "Assador na parrilla",
      "alt": "Assador na parrilla no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/02-esphera-tacas-e-servico.webp",
      "label": "Taças e serviço",
      "alt": "Taças e serviço no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/03-esphera-equipe-preparando-alimentos.webp",
      "label": "Equipe preparando alimentos",
      "alt": "Equipe preparando alimentos no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/04-esphera-prato-de-carne.webp",
      "label": "Prato de carne",
      "alt": "Prato de carne no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/05-esphera-assado-no-fogo-de-chao.webp",
      "label": "Assado no fogo de chão",
      "alt": "Assado no fogo de chão no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/01-esphera-mesa-de-doces.webp",
      "label": "Mesa de doces",
      "alt": "Mesa de doces no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/02-esphera-carnes-no-fogo.webp",
      "label": "Carnes no fogo",
      "alt": "Carnes no fogo no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/06-esphera-legumes-na-grelha.webp",
      "label": "Legumes na grelha",
      "alt": "Legumes na grelha no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/07-esphera-espetinhos-na-brasa.webp",
      "label": "Espetinhos na brasa",
      "alt": "Espetinhos na brasa no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/08-esphera-grelha-com-alimentos.webp",
      "label": "Grelha com alimentos",
      "alt": "Grelha com alimentos no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/09-esphera-carne-na-brasa.webp",
      "label": "Carne na brasa",
      "alt": "Carne na brasa no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/10-esphera-corte-assado-no-fogo.webp",
      "label": "Corte assado no fogo",
      "alt": "Corte assado no fogo no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/11-esphera-cozinha-com-fogo.webp",
      "label": "Cozinha com fogo",
      "alt": "Cozinha com fogo no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/12-esphera-estrutura-grelha-externa.webp",
      "label": "Estrutura grelha externa",
      "alt": "Estrutura grelha externa no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/13-esphera-drink-com-frutas.webp",
      "label": "Drink com frutas",
      "alt": "Drink com frutas no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/14-esphera-taca-ao-entardecer.webp",
      "label": "Taça ao entardecer",
      "alt": "Taça ao entardecer no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/15-esphera-morangos-frescos.webp",
      "label": "Morangos frescos",
      "alt": "Morangos frescos no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/16-esphera-mesa-gastronomica.webp",
      "label": "Mesa gastronômica",
      "alt": "Mesa gastronômica no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/17-esphera-petiscos-servidos.webp",
      "label": "Petiscos servidos",
      "alt": "Petiscos servidos no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/18-esphera-tabua-de-frios.webp",
      "label": "Tábua de frios",
      "alt": "Tábua de frios no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/andre-0081-preparo-de-carnes-na-brasa.jpg",
      "label": "Preparo de carnes no fogo",
      "alt": "Preparo de carnes no fogo no Esphera Glamping",
      "category": "gastronomia"
    },
    {
      "src": "/gastronomia/andre-0090-encontro-a-mesa.jpg",
      "label": "Encontro à mesa",
      "alt": "Encontro à mesa no Esphera Glamping",
      "category": "gastronomia"
    }
  ],
  "o-espaco": [
    { src: "/01-esphera-piscina-sede.webp", label: "Piscina e sede", alt: "Piscina rodeada por jardins e sede envidraçada do Esphera", category: "o-espaco" },
    { src: "/03-esphera-vista-aerea-por-do-sol.webp", label: "Vista aérea ao pôr do sol", alt: "Vista aérea dos campos e domos ao pôr do sol", category: "o-espaco" },
    { src: "/04-esphera-domos-passeio-a-cavalo.webp", label: "Domos e passeio a cavalo", alt: "Domos geodésicos e pessoas passeando a cavalo na propriedade", category: "o-espaco" },
    { src: "/06-esphera-domo-ofuro-por-do-sol.webp", label: "Domo com ofurô", alt: "Domo com ofurô no deck ao pôr do sol", category: "o-espaco" },
    {
      "src": "/esphera-ambiente-convivencia-sinuca.webp",
      "label": "Ambiente de convivência com sinuca",
      "alt": "Área de convivência noturna com mesa de sinuca, lareira e iluminação acolhedora no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/06-esphera-varanda-integrada.webp",
      "label": "Varanda integrada",
      "alt": "Varanda integrada no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/03-esphera-vista-aerea-propriedade.webp",
      "label": "Vista aérea propriedade",
      "alt": "Vista aérea propriedade no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/01-esphera-domo-vista-externa.webp",
      "label": "Domo vista externa",
      "alt": "Domo vista externa no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/07-esphera-jardim-iluminado.webp",
      "label": "Jardim iluminado",
      "alt": "Jardim iluminado no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/05-esphera-detalhes-da-arquitetura.webp",
      "label": "Banheiro",
      "alt": "Banheiro do Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/01-esphera-interior-sede-iluminada.webp",
      "label": "Interior sede iluminada",
      "alt": "Interior sede iluminada no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/02-esphera-paisagem-ao-entardecer.webp",
      "label": "Paisagem ao entardecer",
      "alt": "Paisagem ao entardecer no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/02-esphera-sede-vista-noturna.webp",
      "label": "Sede vista noturna",
      "alt": "Sede vista noturna no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/03-esphera-arquitetura-geodesica-externa.webp",
      "label": "Arquitetura geodésica externa",
      "alt": "Arquitetura geodésica externa no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/04-esphera-interior-do-espaco.webp",
      "label": "Interior do espaço",
      "alt": "Interior do espaço no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/04-esphera-interior-domo.webp",
      "label": "Interior domo",
      "alt": "Interior domo no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/05-esphera-paisagem-campo.webp",
      "label": "Paisagem campo",
      "alt": "Paisagem campo no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/06-esphera-interior-com-vista-externa.webp",
      "label": "Interior com vista externa",
      "alt": "Interior com vista externa no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/07-esphera-balanco-ao-entardecer.webp",
      "label": "Balanço ao entardecer",
      "alt": "Balanço ao entardecer no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/08-esphera-vista-da-paisagem.webp",
      "label": "Vista da paisagem",
      "alt": "Vista da paisagem no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/09-esphera-domo-e-jardim.webp",
      "label": "Domo e jardim",
      "alt": "Domo e jardim no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/10-esphera-vista-aerea-por-do-sol.webp",
      "label": "Vista aérea por do sol",
      "alt": "Vista aérea por do sol no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0109-apresentacao-da-sede.jpg",
      "label": "Apresentação da sede de eventos",
      "alt": "Apresentação da sede de eventos no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0078-corredor-da-sede.jpg",
      "label": "Corredor e detalhes da sede",
      "alt": "Corredor e detalhes da sede no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0080-lareira-e-sala-de-estar.jpg",
      "label": "Lareira e sala de estar",
      "alt": "Lareira e sala de estar no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0082-varanda-com-mobiliario.jpg",
      "label": "Varanda com mobiliário e iluminação",
      "alt": "Varanda com mobiliário e iluminação no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0085-varanda-iluminada-a-noite.jpg",
      "label": "Varanda iluminada à noite",
      "alt": "Varanda iluminada à noite no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0087-sala-de-estar-com-folhagens.jpg",
      "label": "Sala de estar com folhagens",
      "alt": "Sala de estar com folhagens no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0088-sala-com-sofas-e-decoracao.jpg",
      "label": "Sala com sofás e decoração",
      "alt": "Sala com sofás e decoração no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0089-sede-com-luminarias.jpg",
      "label": "Sede com luminárias e mobiliário",
      "alt": "Sede com luminárias e mobiliário no Esphera Glamping",
      "category": "o-espaco"
    },
    {
      "src": "/o-espaco/andre-0091-bar-e-area-de-estar.jpg",
      "label": "Bar e área de estar",
      "alt": "Bar e área de estar no Esphera Glamping",
      "category": "o-espaco"
    }
  ],
  "celebracoes": [
    { src: "/02-esphera-criancas-brincando-por-do-sol.webp", label: "Diversão em família", alt: "Crianças brincando no jardim do Esphera ao pôr do sol", category: "celebracoes" },
    { src: "/05-esphera-casal-fogueira-por-do-sol.webp", label: "Encontro ao redor do fogo", alt: "Casal desfrutando da fogueira ao pôr do sol", category: "celebracoes" },
    {
      "src": "/photography/celebracoes/01-esphera-decoracao-com-baloes.webp",
      "label": "Decoração com balões",
      "alt": "Decoração com balões no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/02-esphera-evento-ao-entardecer.webp",
      "label": "Evento ao entardecer",
      "alt": "Evento ao entardecer no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/03-esphera-grupo-reunido-ao-redor-do-fogo.webp",
      "label": "Grupo reunido ao redor do fogo",
      "alt": "Grupo reunido ao redor do fogo no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/02-esphera-pista-iluminada.webp",
      "label": "Pista iluminada",
      "alt": "Pista iluminada no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/07-esphera-grupo-em-celebracao-externa.webp",
      "label": "Grupo em celebração externa",
      "alt": "Grupo em celebração externa no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/01-esphera-convidados-na-pista.webp",
      "label": "Convidados na pista",
      "alt": "Convidados na pista no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/03-esphera-brinde-na-festa.webp",
      "label": "Brinde na festa",
      "alt": "Brinde na festa no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/04-esphera-ambiente-de-convivencia-noturno.webp",
      "label": "Ambiente de convivência noturno",
      "alt": "Ambiente de convivência noturno no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/04-esphera-convidados-celebrando.webp",
      "label": "Convidados celebrando",
      "alt": "Convidados celebrando no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/05-esphera-encontro-com-balao.webp",
      "label": "Encontro com balao",
      "alt": "Encontro com balao no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/05-esphera-iluminacao-de-evento-na-natureza.webp",
      "label": "Iluminação de evento na natureza",
      "alt": "Iluminação de evento na natureza no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/06-esphera-encontro-visto-do-alto.webp",
      "label": "Encontro visto do alto",
      "alt": "Encontro visto do alto no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/06-esphera-festa-entre-arvores.webp",
      "label": "Festa entre arvores",
      "alt": "Festa entre arvores no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/07-esphera-danca-na-festa.webp",
      "label": "Dança na festa",
      "alt": "Dança na festa no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/andre-0025-musico-em-apresentacao.jpg",
      "label": "Música ao vivo em uma celebração",
      "alt": "Música ao vivo em uma celebração no Esphera Glamping",
      "category": "celebracoes"
    },
    {
      "src": "/photography/celebracoes/andre-0083-festa-ao-ar-livre-iluminada.jpg",
      "label": "Festa ao ar livre iluminada",
      "alt": "Festa ao ar livre iluminada no Esphera Glamping",
      "category": "celebracoes"
    }
  ],
  "cerimonialistas": [
    {
      "src": "/cerimonialistas-ambientacao/05-esphera-mesa-ao-ar-livre.webp",
      "label": "Mesa ao ar livre",
      "alt": "Mesa ao ar livre no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/01-esphera-recepcao-mesas-decoradas.webp",
      "label": "Recepção mesas decoradas",
      "alt": "Recepção mesas decoradas no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/02-esphera-arranjos-e-velas.webp",
      "label": "Arranjos e velas",
      "alt": "Arranjos e velas no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/01-esphera-estrutura-de-bar-e-recepcao.webp",
      "label": "Estrutura de bar e recepção",
      "alt": "Estrutura de bar e recepção no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/04-esphera-arranjo-floral-branco.webp",
      "label": "Arranjo floral branco",
      "alt": "Arranjo floral branco no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/02-esphera-detalhes-decorativos-da-sede.webp",
      "label": "Detalhes decorativos da sede",
      "alt": "Detalhes decorativos da sede no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/03-esphera-composicao-decorativa-interior.webp",
      "label": "Composicao decorativa interior",
      "alt": "Composicao decorativa interior no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/03-esphera-folhagens-e-decoracao.webp",
      "label": "Folhagens e decoração",
      "alt": "Folhagens e decoração no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/06-esphera-mesa-posta-detalhe.webp",
      "label": "Mesa posta detalhe",
      "alt": "Mesa posta detalhe no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/07-esphera-arranjo-na-recepcao.webp",
      "label": "Arranjo na recepção",
      "alt": "Arranjo na recepção no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/08-esphera-mesa-com-vista-jardim.webp",
      "label": "Mesa com vista jardim",
      "alt": "Mesa com vista jardim no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/09-esphera-pendente-e-decoracao.webp",
      "label": "Pendente e decoração",
      "alt": "Pendente e decoração no Esphera Glamping",
      "category": "cerimonialistas"
    },
    {
      "src": "/cerimonialistas-ambientacao/andre-0066-mesa-posta-e-arranjos.jpg",
      "label": "Mesa posta e arranjos",
      "alt": "Mesa posta e arranjos no Esphera Glamping",
      "category": "cerimonialistas"
    }
  ],
  "corporativos": [
    { src: "/eventos-corporativos-ambientacao/nova-sede-iluminada.jpg", label: "Sede iluminada para receber", alt: "Fachada e iluminação acolhedora da sede para encontros e eventos", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/nova-mesa-posta.jpg", label: "Mesa posta para recepção", alt: "Mesa preparada para receber convidados em ambiente de eventos", category: "corporativos" },
    { src: "/09-esphera-evento-corporativo-vista-aerea.webp", label: "Confraternização na sede", alt: "Vista aérea de evento com convidados e gastronomia ao ar livre no Esphera", category: "corporativos" },
    { src: "/07-esphera-convivencia-gastronomia-por-do-sol.webp", label: "Convivência ao pôr do sol", alt: "Convidados convivendo e desfrutando da gastronomia ao pôr do sol", category: "corporativos" },
    { src: "/08-esphera-salao-para-eventos.webp", label: "Salão preparado para receber", alt: "Salão interno amplo com decoração e iluminação natural", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/01-esphera-palestra-turismo-experiencia.webp", label: "Palestra sobre turismo de experiência", alt: "Palestra para profissionais no salão do Esphera, com projeção e participantes sentados", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/02-esphera-encontro-lideranca-almoco.webp", label: "Almoço de encontro de lideranças", alt: "Encontro de lideranças com almoço em mesas coletivas no salão do Esphera", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/03-esphera-atividade-bem-estar.webp", label: "Atividade de bem-estar em grupo", alt: "Grupo praticando meditação e bem-estar no salão do Esphera", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/04-esphera-salao-formato-auditorio.webp", label: "Salão preparado em formato auditório", alt: "Salão do Esphera organizado com cadeiras para apresentação e treinamento", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/05-esphera-encontro-diretores-gastronomia.webp", label: "Encontro de diretores à mesa", alt: "Participantes em encontro de diretores com gastronomia e área de convivência do Esphera", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/06-esphera-palestra-corporativa.webp", label: "Apresentação para equipe", alt: "Palestrante apresentando conteúdo para participantes sentados no salão do Esphera", category: "corporativos" },
    { src: "/eventos-corporativos-ambientacao/07-esphera-encontro-corporativo-noturno.webp", label: "Encontro corporativo à noite", alt: "Encontro de equipe com apresentação e iluminação noturna acolhedora no Esphera", category: "corporativos" },
    {
      "src": "/eventos-corporativos-ambientacao/01-esphera-salao-mesa-coletiva.webp",
      "label": "Salão mesa coletiva",
      "alt": "Salão mesa coletiva no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/03-esphera-area-de-convivencia-e-mobiliario.webp",
      "label": "Area de convivência e mobiliário",
      "alt": "Area de convivência e mobiliário no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/02-esphera-grupo-em-atividade-externa.webp",
      "label": "Grupo em atividade externa",
      "alt": "Grupo em atividade externa no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/03-esphera-salao-integrado.webp",
      "label": "Salão integrado",
      "alt": "Salão integrado no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/02-esphera-mesa-com-vista.webp",
      "label": "Mesa com vista",
      "alt": "Mesa com vista no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/01-esphera-sede-para-encontros.webp",
      "label": "Sede para encontros",
      "alt": "Sede para encontros no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/04-esphera-mesa-para-recepcao.webp",
      "label": "Mesa para recepção",
      "alt": "Mesa para recepção no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/nova-area-convivencia.jpg",
      "label": "Área de convivência da sede",
      "alt": "Área de convivência da sede no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/nova-sede-eventos.jpg",
      "label": "Sede preparada para eventos",
      "alt": "Sede preparada para eventos no Esphera Glamping",
      "category": "corporativos"
    },
    {
      "src": "/eventos-corporativos-ambientacao/novo-encontro-ar-livre.jpg",
      "label": "Convivência ao ar livre",
      "alt": "Convivência ao ar livre no Esphera Glamping",
      "category": "corporativos"
    }
  ],
  "retiros-reunioes": [
    {
      "src": "/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp",
      "label": "Area de convivência por do sol",
      "alt": "Area de convivência por do sol no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/01-esphera-grupo-na-natureza.webp",
      "label": "Grupo na natureza",
      "alt": "Grupo na natureza no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/02-esphera-experiencia-no-domo-ao-entardecer.webp",
      "label": "Experiencia no domo ao entardecer",
      "alt": "Experiencia no domo ao entardecer no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/03-esphera-musica-ao-redor-do-fogo.webp",
      "label": "Música ao redor do fogo",
      "alt": "Música ao redor do fogo no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/02-esphera-fogueira-e-horizonte.webp",
      "label": "Fogueira e horizonte",
      "alt": "Fogueira e horizonte no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/01-esphera-musica-e-convivencia-ao-ar-livre.webp",
      "label": "Música e convivência ao ar livre",
      "alt": "Música e convivência ao ar livre no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/03-esphera-fogueira-e-paisagem.webp",
      "label": "Fogueira e paisagem",
      "alt": "Fogueira e paisagem no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/04-esphera-convivencia-ao-por-do-sol.webp",
      "label": "Convivência ao por do sol",
      "alt": "Convivência ao por do sol no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/05-esphera-encontro-ao-entardecer.webp",
      "label": "Encontro ao entardecer",
      "alt": "Encontro ao entardecer no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/05-esphera-fogo-de-chao-no-jardim.webp",
      "label": "Fogo de chão no jardim",
      "alt": "Fogo de chão no jardim no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/andre-0079-convivencia-ao-redor-do-fogo.jpg",
      "label": "Convivência ao redor do fogo",
      "alt": "Convivência ao redor do fogo no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/andre-0084-grupo-na-varanda.jpg",
      "label": "Grupo em momento de convivência na varanda",
      "alt": "Grupo em momento de convivência na varanda no Esphera Glamping",
      "category": "retiros-reunioes"
    },
    {
      "src": "/retiros-e-reunioes-ambientacao/andre-0086-conversa-junto-a-fogueira.jpg",
      "label": "Conversa junto à fogueira",
      "alt": "Conversa junto à fogueira no Esphera Glamping",
      "category": "retiros-reunioes"
    }
  ]
};
// Alterna as categorias na galeria geral para não abrir com uma única modalidade.
const categories = Object.values(PHOTO_CATALOG);
export const ALL_PHOTOS: GalleryPhoto[] = Array.from({length: Math.max(...categories.map(p => p.length))}, (_, i) => categories.flatMap(p => p[i] ? [p[i]] : [])).flat();
export const PAGE_COVERS: Record<string, GalleryPhoto> = {
  "casamentos": {
    "src": "/casamentos/05-esphera-casal-no-jardim.webp",
    "label": "Noiva morena e noivo no jardim",
    "alt": "Noiva morena de cabelos longos com o noivo no jardim do Esphera Glamping",
    "category": "casamentos"
  },
  "o-espaco": {
    "src": "/o-espaco/06-esphera-varanda-integrada.webp",
    "label": "Varanda integrada",
    "alt": "Varanda integrada no Esphera Glamping",
    "category": "o-espaco"
  },
  "eventos-corporativos": {
    "src": "/09-esphera-evento-corporativo-vista-aerea.webp",
    "label": "Confraternização ao ar livre",
    "alt": "Vista aérea de confraternização com convidados, gastronomia e sede do Esphera",
    "category": "corporativos"
  },
  "aniversarios": {
    "src": "/photography/celebracoes/02-esphera-evento-ao-entardecer.webp",
    "label": "Evento ao entardecer",
    "alt": "Evento ao entardecer no Esphera Glamping",
    "category": "celebracoes"
  },
  "gastronomia": {
    "src": "/gastronomia/01-esphera-assador-na-parrilla.webp",
    "label": "Assador na parrilla",
    "alt": "Assador na parrilla no Esphera Glamping",
    "category": "gastronomia"
  },
  "cerimonialistas": {
    "src": "/cerimonialistas-ambientacao/01-esphera-estrutura-de-bar-e-recepcao.webp",
    "label": "Estrutura de bar e recepção",
    "alt": "Estrutura de bar e recepção no Esphera Glamping",
    "category": "cerimonialistas"
  },
  "reunioes-empresariais": {
    "src": "/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp",
    "label": "Area de convivência por do sol",
    "alt": "Area de convivência por do sol no Esphera Glamping",
    "category": "retiros-reunioes"
  },
  "retiros-corporativos": {
    "src": "/retiros-e-reunioes-ambientacao/02-esphera-experiencia-no-domo-ao-entardecer.webp",
    "label": "Experiencia no domo ao entardecer",
    "alt": "Experiencia no domo ao entardecer no Esphera Glamping",
    "category": "retiros-reunioes"
  }
};
export const PAGE_PHOTOS: Record<string, GalleryPhoto[]> = {
  casamentos: PHOTO_CATALOG.casamentos,
  'o-espaco': [
    ...PHOTO_CATALOG['o-espaco'].filter(p => !['/o-espaco/01-esphera-domo-vista-externa.webp', '/o-espaco/07-esphera-jardim-iluminado.webp', '/o-espaco/05-esphera-detalhes-da-arquitetura.webp'].includes(p.src)),
    ...PHOTO_CATALOG.corporativos.filter(p => p.src === '/07-esphera-convivencia-gastronomia-por-do-sol.webp'),
    ...PHOTO_CATALOG.celebracoes.filter(p => p.src === '/02-esphera-criancas-brincando-por-do-sol.webp'),
  ],
  'eventos-corporativos': PHOTO_CATALOG.corporativos,

  aniversarios: [
    ...PHOTO_CATALOG.celebracoes,
    ...PHOTO_CATALOG.corporativos.filter(p => p.src === '/07-esphera-convivencia-gastronomia-por-do-sol.webp'),
  ],
  gastronomia: PHOTO_CATALOG.gastronomia,
  cerimonialistas: PHOTO_CATALOG.cerimonialistas,
  'reunioes-empresariais': [...PHOTO_CATALOG.corporativos.slice(0, 6), ...PHOTO_CATALOG['retiros-reunioes'].filter(p => ["/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp","/retiros-e-reunioes-ambientacao/01-esphera-grupo-na-natureza.webp","/retiros-e-reunioes-ambientacao/01-esphera-musica-e-convivencia-ao-ar-livre.webp","/retiros-e-reunioes-ambientacao/04-esphera-convivencia-ao-por-do-sol.webp","/retiros-e-reunioes-ambientacao/05-esphera-encontro-ao-entardecer.webp"].includes(p.src))],
  'retiros-corporativos': PHOTO_CATALOG['retiros-reunioes'].filter(p => !["/retiros-e-reunioes-ambientacao/04-esphera-area-de-convivencia-por-do-sol.webp","/retiros-e-reunioes-ambientacao/01-esphera-grupo-na-natureza.webp","/retiros-e-reunioes-ambientacao/01-esphera-musica-e-convivencia-ao-ar-livre.webp","/retiros-e-reunioes-ambientacao/04-esphera-convivencia-ao-por-do-sol.webp","/retiros-e-reunioes-ambientacao/05-esphera-encontro-ao-entardecer.webp"].includes(p.src)),
};
// Direção de arte: imagens fortes primeiro, com pessoas e variedade de experiências.
// A seleção é feita por caminhos existentes no catálogo; nenhuma fotografia é duplicada.
const FEATURED_PHOTO_ORDER: Record<string, string[]> = {
  'o-espaco': [
    '/03-esphera-vista-aerea-por-do-sol.webp',
    '/01-esphera-piscina-sede.webp',
    '/07-esphera-convivencia-gastronomia-por-do-sol.webp',
    '/06-esphera-domo-ofuro-por-do-sol.webp',
    '/02-esphera-criancas-brincando-por-do-sol.webp',
  ],
  'eventos-corporativos': [
    '/eventos-corporativos-ambientacao/06-esphera-palestra-corporativa.webp',
    '/eventos-corporativos-ambientacao/02-esphera-encontro-lideranca-almoco.webp',
    '/eventos-corporativos-ambientacao/03-esphera-atividade-bem-estar.webp',
    '/07-esphera-convivencia-gastronomia-por-do-sol.webp',
    '/eventos-corporativos-ambientacao/07-esphera-encontro-corporativo-noturno.webp',
  ],
  aniversarios: [
    '/photography/celebracoes/04-esphera-convidados-celebrando.webp',
    '/photography/celebracoes/03-esphera-grupo-reunido-ao-redor-do-fogo.webp',
    '/07-esphera-convivencia-gastronomia-por-do-sol.webp',
    '/photography/celebracoes/02-esphera-evento-ao-entardecer.webp',
  ],
  'reunioes-empresariais': [
    '/eventos-corporativos-ambientacao/06-esphera-palestra-corporativa.webp',
    '/eventos-corporativos-ambientacao/02-esphera-encontro-lideranca-almoco.webp',
    '/eventos-corporativos-ambientacao/04-esphera-salao-formato-auditorio.webp',
    '/eventos-corporativos-ambientacao/03-esphera-atividade-bem-estar.webp',
  ],
};
export function getHighlights(slug: string): GalleryPhoto[] {
  const photos = (PAGE_PHOTOS[slug] || []).filter(p => p.src !== PAGE_COVERS[slug]?.src);
  const desired = FEATURED_PHOTO_ORDER[slug] || [];
  const ranked = desired.map(src => photos.find(p => p.src === src)).filter((p): p is GalleryPhoto => Boolean(p));
  const seen = new Set(ranked.map(p => p.src));
  return [...ranked, ...photos.filter(p => !seen.has(p.src))].slice(0, slug === 'aniversarios' ? 9 : 5);
}

// Orientações das curadorias V2/V3, conferidas pelos tamanhos dos arquivos.
// Preserva o arquivo inteiro nas miniaturas quando um recorte horizontal sacrificaria o assunto.
const PORTRAIT_PHOTOS = new Set<string>([
  "/eventos-corporativos-ambientacao/01-esphera-palestra-turismo-experiencia.webp",
  "/eventos-corporativos-ambientacao/02-esphera-encontro-lideranca-almoco.webp",
  "/photography/celebracoes/andre-0025-musico-em-apresentacao.jpg",
  "/o-espaco/andre-0109-apresentacao-da-sede.jpg",
  "/casamentos/andre-0056-noivos-no-campo.jpg",
  "/casamentos/andre-0057-noiva-com-vestido-no-campo.jpg",
  "/casamentos/andre-0064-maos-dos-noivos-na-festa.jpg",
  "/cerimonialistas-ambientacao/andre-0066-mesa-posta-e-arranjos.jpg",
  "/casamentos/06-esphera-altar-e-decoracao-externa.webp",
  "/casamentos/10-esphera-mesa-posta-e-flores.webp",
  "/casamentos/11-esphera-recepcao-mesas-e-arranjos.webp",
  "/casamentos/12-esphera-preparacao-da-noiva.webp",
  "/casamentos/13-esphera-retrato-do-noivo.webp",
  "/casamentos/15-esphera-noiva-com-amigas.webp",
  "/casamentos/16-esphera-vestido-da-noiva.webp",
  "/casamentos/17-esphera-retrato-noiva-jardim.webp",
  "/casamentos/18-esphera-noiva-com-buque.webp",
  "/casamentos/21-esphera-entrada-da-noiva.webp",
  "/casamentos/23-esphera-noivos-caminhando-no-jardim.webp",
  "/casamentos/29-esphera-beijo-dos-noivos.webp",
  "/casamentos/02-esphera-entrada-cerimonia.webp",
  "/casamentos/03-esphera-noivos-no-altar.webp",
  "/casamentos/04-esphera-noiva-na-paisagem.webp",
  "/casamentos/05-esphera-casal-no-jardim.webp",
  "/casamentos/06-esphera-votos-dos-noivos.webp",
  "/casamentos/07-esphera-danca-dos-noivos.webp",
  "/casamentos/08-esphera-casal-luzes-da-festa.webp",
  "/casamentos/09-esphera-cerimonia-entre-flores.webp",
  "/casamentos/10-esphera-cadeiras-no-jardim.webp",
  "/casamentos/11-esphera-casal-no-campo.webp",
  "/casamentos/12-esphera-saida-da-cerimonia.webp",
  "/casamentos/14-esphera-retrato-preto-e-branco.webp",
  "/gastronomia/09-esphera-carne-na-brasa.webp",
  "/gastronomia/10-esphera-corte-assado-no-fogo.webp",
  "/gastronomia/13-esphera-drink-com-frutas.webp",
  "/gastronomia/14-esphera-taca-ao-entardecer.webp",
  "/gastronomia/15-esphera-morangos-frescos.webp",
  "/gastronomia/16-esphera-mesa-gastronomica.webp",
  "/gastronomia/17-esphera-petiscos-servidos.webp",
  "/gastronomia/18-esphera-tabua-de-frios.webp",
  "/gastronomia/01-esphera-mesa-de-doces.webp",
  "/gastronomia/02-esphera-carnes-no-fogo.webp",
  "/o-espaco/04-esphera-interior-domo.webp",
  "/o-espaco/05-esphera-paisagem-campo.webp",
  "/o-espaco/06-esphera-interior-com-vista-externa.webp",
  "/o-espaco/07-esphera-jardim-iluminado.webp",
  "/o-espaco/08-esphera-vista-da-paisagem.webp",
  "/photography/celebracoes/01-esphera-decoracao-com-baloes.webp",
  "/photography/celebracoes/03-esphera-grupo-reunido-ao-redor-do-fogo.webp",
  "/photography/celebracoes/04-esphera-ambiente-de-convivencia-noturno.webp",
  "/photography/celebracoes/05-esphera-iluminacao-de-evento-na-natureza.webp",
  "/photography/celebracoes/07-esphera-grupo-em-celebracao-externa.webp",
  "/photography/celebracoes/01-esphera-convidados-na-pista.webp",
  "/photography/celebracoes/02-esphera-pista-iluminada.webp",
  "/photography/celebracoes/03-esphera-brinde-na-festa.webp",
  "/photography/celebracoes/04-esphera-convidados-celebrando.webp",
  "/photography/celebracoes/05-esphera-encontro-com-balao.webp",
  "/photography/celebracoes/07-esphera-danca-na-festa.webp",
  "/retiros-e-reunioes-ambientacao/02-esphera-experiencia-no-domo-ao-entardecer.webp",
  "/retiros-e-reunioes-ambientacao/03-esphera-fogueira-e-paisagem.webp",
  "/retiros-e-reunioes-ambientacao/04-esphera-convivencia-ao-por-do-sol.webp",
  "/retiros-e-reunioes-ambientacao/05-esphera-fogo-de-chao-no-jardim.webp",
  "/retiros-e-reunioes-ambientacao/01-esphera-grupo-na-natureza.webp",
  "/cerimonialistas-ambientacao/02-esphera-detalhes-decorativos-da-sede.webp",
  "/cerimonialistas-ambientacao/03-esphera-composicao-decorativa-interior.webp",
  "/cerimonialistas-ambientacao/01-esphera-recepcao-mesas-decoradas.webp",
  "/cerimonialistas-ambientacao/02-esphera-arranjos-e-velas.webp",
  "/cerimonialistas-ambientacao/03-esphera-folhagens-e-decoracao.webp",
  "/cerimonialistas-ambientacao/04-esphera-arranjo-floral-branco.webp",
  "/cerimonialistas-ambientacao/05-esphera-mesa-ao-ar-livre.webp",
  "/cerimonialistas-ambientacao/06-esphera-mesa-posta-detalhe.webp",
  "/cerimonialistas-ambientacao/07-esphera-arranjo-na-recepcao.webp",
  "/cerimonialistas-ambientacao/08-esphera-mesa-com-vista-jardim.webp",
  "/cerimonialistas-ambientacao/09-esphera-pendente-e-decoracao.webp",
  "/eventos-corporativos-ambientacao/02-esphera-mesa-com-vista.webp",
  "/eventos-corporativos-ambientacao/04-esphera-mesa-para-recepcao.webp",
  "/casamentos/andre-danca.jpg",
  "/casamentos/11-esphera-recepcao-mesas-e-arranjos.webp",
]);
const KEEP_FULL_PHOTOS = new Set<string>([
  "/casamentos/04-esphera-outro-casal-cerimonia-oliveiras.webp", // crédito do fotógrafo no canto
  "/casamentos/14-esphera-brinde-antes-da-cerimonia.webp",
  "/casamentos/34-esphera-noivos-com-convidados.webp",
  "/eventos-corporativos-ambientacao/novo-encontro-ar-livre.jpg",
]);
export function preservePhotoFrame(src: string): boolean { return PORTRAIT_PHOTOS.has(src) || KEEP_FULL_PHOTOS.has(src); }
