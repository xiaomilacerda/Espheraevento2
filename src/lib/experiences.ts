export interface Experience {
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image: string;
  message: string;
  highlights: { title: string; text: string }[];
  planning: { title: string; text: string }[];
}

export const experiences: Record<string, Experience> = {
  casamentos: {
    title: 'Casamentos e mini weddings',
    seoTitle: 'Casamentos e Mini Weddings em Gravataí | Esphera Glamping',
    description: "Casamentos intimistas e mini weddings em Gravataí, RS. Cerimônias ao ar livre, natureza, sede de eventos e possibilidade de hospedagem no Esphera.",
    eyebrow: 'Celebrações · Casamentos',
    headline: "Casamentos e mini weddings em meio à natureza.",
    intro: "O cenário perfeito para celebrar o amor. A natureza faz parte da decoração. Oliveiras, jardins, açudes, céu aberto e a tranquilidade do campo criam um cenário cheio de significado para celebrar ao lado de quem realmente importa.",
    image: 'wedding',
    message: 'Olá! Gostaria de conhecer o Esphera para realizar um casamento e solicitar uma visita.',
    highlights: [
      { title: "Cerimônia e recepção", text: "Imagine dizer o sim em meio à natureza, sob nossas oliveiras, com uma vista encantadora como cenário. Um espaço especial para cerimônias ao ar livre e uma sede acolhedora para celebrar com seus convidados." },
      { title: "Gastronomia com liberdade", text: "Cada celebração tem seu próprio sabor. Contamos com cozinhas e churrasqueiras, parceiros de gastronomia e drinks, mas você também pode trazer seus próprios fornecedores e personalizar cada detalhe." },
      { title: "Oito domos geodésicos", text: "Nossa arquitetura original, integrada à natureza. Oito domos que oferecem conforto, privacidade e uma experiência de hospedagem singular para receber seus convidados mais especiais." },
      { title: "Uma celebração que dura o final de semana", text: "Imagine reunir padrinhos, familiares e amigos para viver muito mais que uma festa. Hospedar as pessoas mais importantes e prolongar a celebração é um dos grandes diferenciais do Esphera. Para mini weddings, há possibilidade de locação do espaço sem hospedagem; para eventos maiores e noturnos, pode ser necessária a locação integral, incluindo os domos." },
    ],
    planning: [
      { title: 'Data e convidados', text: 'Compartilhe o período desejado e uma estimativa de pessoas.' },
      { title: 'Estilo da celebração', text: 'Conte como imagina a cerimônia, a recepção e os momentos de convivência.' },
      { title: 'Visita e condições', text: 'A equipe avalia o formato, horários, som, hospedagem e eventual necessidade de exclusividade antes de apresentar as possibilidades.' },
    ],
  },
  'eventos-corporativos': {
    title: 'Eventos corporativos',
    seoTitle: 'Eventos Corporativos em Gravataí | Esphera Glamping',
    description: "Eventos corporativos em Gravataí: reuniões executivas, workshops, off-sites, team building e confraternizações em meio à natureza no Esphera.",
    eyebrow: 'Empresas · Encontros',
    headline: "Experiências corporativas que aproximam pessoas e ideias.",
    intro: "Saia do ambiente convencional. Entre natureza, arquitetura e gastronomia, o Esphera oferece possibilidades para reuniões executivas, workshops, off-sites, integração e celebrações de equipes.",
    image: 'corporate',
    message: 'Olá! Estou organizando um evento corporativo e gostaria de solicitar informações e uma visita ao Esphera.',
    highlights: [
      { title: "Reuniões e encontros executivos", text: "Saia do ambiente convencional. Um cenário inspirador para reuniões estratégicas, encontros de liderança e planejamento empresarial." },
      { title: "Workshops, palestras e treinamentos", text: "Espaços versáteis para palestras em formato auditório, capacitações, workshops e atividades em grupo, com diferentes possibilidades de configuração." },
      { title: "Off-sites e team building", text: "Tire sua equipe da rotina. Imersões corporativas, planejamento estratégico e experiências de integração que estimulam criatividade, colaboração e novas conexões." },
      { title: "Gastronomia e confraternizações", text: "Bons encontros merecem boas experiências. Gastronomia com parceiros, churrasco, almoços e jantares para celebrar conquistas e aproximar equipes." },
    ],
    planning: [
      { title: 'Objetivo', text: 'Diga se é uma confraternização, encontro de integração ou evento institucional.' },
      { title: 'Perfil do grupo', text: 'Informe data desejada, duração e número aproximado de participantes.' },
      { title: 'Estrutura necessária', text: 'Descreva recursos, serviços e fornecedores desejados; a equipe confirma a viabilidade.' },
    ],
  },
  'reunioes-empresariais': {
    title: 'Reuniões empresariais',
    seoTitle: 'Reuniões Empresariais em Gravataí | Esphera Glamping',
    description: 'Reuniões estratégicas e encontros de liderança em meio à natureza, em Gravataí, RS. Planeje o encontro e solicite uma visita técnica.',
    eyebrow: 'Empresas · Reuniões',
    headline: 'Novos ambientes. Novas conversas. Novas perspectivas.',
    intro: 'Reuniões importantes merecem tempo e atenção. Uma mudança de cenário pode criar espaço para conversas mais presentes e produtivas.',
    image: 'meeting',
    message: 'Olá! Gostaria de consultar as possibilidades para uma reunião empresarial no Esphera.',
    highlights: [
      { title: 'Planejamento', text: 'Um ambiente para encontros de planejamento e conversas estratégicas.' },
      { title: 'Lideranças e equipes', text: 'Possibilidades de reuniões com diferentes perfis de grupos, sujeitas à avaliação de formato.' },
      { title: 'Configuração sob consulta', text: 'Mobiliário, internet, recursos audiovisuais e alimentação precisam ser confirmados para cada proposta.' },
    ],
    planning: [
      { title: 'Dinâmica', text: 'Explique se haverá apresentações, grupos de trabalho ou conversas de liderança.' },
      { title: 'Participantes', text: 'Indique a quantidade aproximada e o período.' },
      { title: 'Necessidades técnicas', text: 'Liste antecipadamente recursos indispensáveis para que a equipe avalie o atendimento.' },
    ],
  },
  'retiros-corporativos': {
    title: 'Retiros e imersões corporativas',
    seoTitle: 'Retiros e Imersões Corporativas em Gravataí | Esphera',
    description: 'Off-sites, encontros de equipe e imersões corporativas na natureza em Gravataí, RS. Possibilidade de hospedagem sob consulta.',
    eyebrow: 'Empresas · Imersões',
    headline: 'Às vezes, é preciso mudar o cenário para encontrar novas ideias.',
    intro: 'Sair do ritmo habitual pode ser o primeiro passo para pensar em conjunto, fortalecer vínculos e dar espaço a novas perspectivas.',
    image: 'retreat',
    message: 'Olá! Quero planejar uma imersão corporativa no Esphera e consultar as possibilidades.',
    highlights: [
      { title: 'Off-sites', text: 'Encontros de trabalho e planejamento fora do escritório.' },
      { title: 'Convivência', text: 'Ambientes que convidam a conversas e momentos de equipe.' },
      { title: 'Hospedagem sob consulta', text: 'Os oito domos podem ser considerados na conversa sobre o evento, conforme disponibilidade, modalidade e condições.' },
    ],
    planning: [
      { title: 'Propósito', text: 'Compartilhe o que a equipe pretende trabalhar durante a imersão.' },
      { title: 'Duração', text: 'Informe se o encontro envolve um dia ou interesse em pernoite.' },
      { title: 'Serviços', text: 'A equipe avalia gastronomia, uso dos ambientes, hospedagem e eventuais necessidades de privacidade.' },
    ],
  },
  aniversarios: {
    title: 'Aniversários e celebrações',
    seoTitle: 'Aniversários e Celebrações em Gravataí | Esphera',
    description: "Aniversários, festas de 15 anos, confrarias e celebrações especiais em Gravataí, RS. Conheça os ambientes do Esphera e solicite uma visita.",
    eyebrow: 'Celebrações · Momentos',
    headline: "Celebrações que se transformam em memórias.",
    intro: "Aniversários, festas de 15 anos, confrarias e encontros entre amigos merecem um cenário à altura. No Esphera, natureza e arquitetura criam a atmosfera para celebrar momentos especiais.",
    image: 'birthday',
    message: 'Olá! Gostaria de conversar sobre um aniversário ou uma celebração particular no Esphera.',
    highlights: [
      { title: "Celebrações que viram memórias", text: "Aniversários, festas de 15 anos, confrarias, encontros de amigos e comemorações especiais. Toda ocasião merece um cenário à altura. No Esphera, celebrar ganha um significado ainda mais especial." },
      { title: "Chegue e viva a experiência", text: "Esqueça os espaços convencionais e os ambientes sem personalidade. O Esphera já está integrado, ambientado e preparado para receber. Um cenário completo, onde cada detalhe contribui para uma celebração especial e seus convidados só precisam chegar e aproveitar." },
      { title: "Natureza como cenário, arquitetura como inspiração", text: "Mata nativa, açudes, jardins, arquitetura singular e iluminação acolhedora. Aqui, a natureza já é parte da decoração e cada ambiente revela um charme próprio." },
    ],
    planning: [
      { title: 'Ocasião', text: 'Conte o que pretende celebrar e quem deseja reunir.' },
      { title: 'Data e formato', text: 'Informe o período e se imagina um encontro diurno ou noturno.' },
      { title: 'Serviços', text: 'A equipe esclarece opções de uso do espaço, alimentação e condições aplicáveis.' },
    ],
  },
  cerimonialistas: {
    title: 'Cerimonialistas e produtores',
    seoTitle: 'Espaço para Cerimonialistas em Gravataí | Esphera',
    description: 'Cerimonialistas e produtores de eventos: conheça o Esphera Glamping, em Gravataí, RS, e solicite uma visita técnica.',
    eyebrow: 'Profissionais · Parcerias',
    headline: 'Boas experiências começam com grandes parcerias.',
    intro: 'Um espaço para profissionais que valorizam boas relações, atenção aos detalhes e celebrações cuidadosamente planejadas.',
    image: 'manifesto',
    message: 'Olá! Sou cerimonialista ou produtor de eventos e gostaria de conhecer o Esphera e conversar sobre parcerias.',
    highlights: [
      { title: 'Visita técnica', text: 'Conheça os ambientes e converse sobre a utilização do espaço em seus projetos.' },
      { title: 'Diferentes experiências', text: 'Casamentos, celebrações e encontros corporativos são avaliados conforme suas necessidades.' },
      { title: 'Parceria sob medida', text: 'Condições comerciais e eventuais parcerias são discutidas individualmente e em privado, sem comissões anunciadas.' },
    ],
    planning: [
      { title: 'Apresente seu trabalho', text: 'Conte quais tipos de evento organiza e em qual região atua.' },
      { title: 'Conheça o espaço', text: 'Solicite uma visita técnica para compreender os ambientes.' },
      { title: 'Alinhe as condições', text: 'A equipe apresenta possibilidades e requisitos antes de qualquer compromisso.' },
    ],
  },
  'o-espaco': {
    title: 'O espaço',
    seoTitle: 'Conheça o Espaço de Eventos em Gravataí | Esphera Glamping',
    description: "Conheça a sede para eventos, os ambientes externos, os açudes e oito domos geodésicos do Esphera em Gravataí. Solicite uma visita ao espaço.",
    eyebrow: 'Arquitetura · Natureza',
    headline: "Um lugar para descobrir, sentir e compartilhar.",
    intro: "Em meio à natureza, o Esphera oferece espaços especiais para celebrações, workshops e encontros corporativos. Uma experiência que pode ir além do evento, integrando a hospedagem nos domos geodésicos e criando mais tempo para celebrar, conviver e aproveitar cada instante.",
    image: 'manifesto',
    message: 'Olá! Gostaria de conhecer os ambientes do Esphera e solicitar uma visita.',
    highlights: [
      { title: "Sede principal", text: "Com 240 m² de área coberta e capacidade para até 90 pessoas, a sede acolhe casamentos, mini weddings, jantares, aniversários e encontros corporativos. Eventos maiores podem integrar áreas externas e estruturas complementares, conforme planejamento." },
      { title: "Áreas externas", text: "A natureza como protagonista. Açudes, mata nativa, paisagens exuberantes e um pôr do sol inesquecível criam cenários mágicos para cerimônias, celebrações e experiências ao ar livre." },
      { title: "Oito domos geodésicos", text: "Nossa inspiração original e a essência do Esphera. Oito refúgios em meio à natureza, onde arquitetura, conforto e aconchego se encontram. Uma experiência de hospedagem que pode complementar seu evento ou ser vivida independentemente." },
    ],
    planning: [
      { title: 'Conheça o local', text: 'Uma visita permite avaliar os ambientes de acordo com o seu projeto.' },
      { title: 'Explique o formato', text: 'Conte a ocasião, período e número aproximado de participantes.' },
      { title: 'Alinhe detalhes', text: 'A equipe confirma infraestrutura, serviços e condições aplicáveis.' },
    ],
  },
  gastronomia: {
    title: 'Gastronomia',
    seoTitle: 'Gastronomia para Eventos | Esphera Glamping Eventos',
    description: 'Conheça a estrutura gastronômica para eventos do Esphera Glamping, em Gravataí: parrilla uruguaia, forno a lenha e cozinha de apoio, conforme proposta.',
    eyebrow: 'Sabores · Encontros',
    headline: 'O sabor de estar junto.',
    intro: 'O Esphera conta com parrilla uruguaia, forno a lenha e cozinha de apoio na estrutura de eventos. A proposta gastronômica e os serviços de cada ocasião devem ser combinados previamente.',
    image: 'food',
    message: 'Olá! Gostaria de informações sobre as possibilidades gastronômicas para um evento no Esphera.',
    highlights: [
      { title: 'Momentos à mesa', text: 'O espaço oferece possibilidades de convivência e experiências gastronômicas para encontros sociais e profissionais, sob consulta.' },
      { title: 'Parrilla e forno a lenha', text: 'A estrutura do Esphera inclui parrilla uruguaia, forno a lenha e cozinha de apoio para eventos. Serviços gastronômicos são definidos na proposta.' },
      { title: 'Tudo conforme a proposta', text: 'Cardápios, bebidas, fornecedores e serviços incluídos precisam ser confirmados diretamente com a equipe.' },
    ],
    planning: [
      { title: 'Formato do encontro', text: 'Informe se deseja uma celebração, encontro corporativo ou outra experiência.' },
      { title: 'Preferências', text: 'Compartilhe necessidades ou expectativas sobre alimentação.' },
      { title: 'Proposta', text: 'A equipe verifica possibilidades e detalha o escopo.' },
    ],
  },
  galeria: {
    title: 'Galeria',
    seoTitle: 'Galeria de Fotos | Esphera Glamping Eventos',
    description: 'Veja registros da estrutura e dos ambientes do Esphera Glamping Eventos em Gravataí, RS. Conheça o espaço e solicite uma visita.',
    eyebrow: 'Imagens · Atmosfera',
    headline: 'Momentos que dizem mais do que palavras.',
    intro: 'Uma seleção de registros do Esphera para descobrir seus ambientes e imaginar novas experiências.',
    image: 'hero',
    message: 'Olá! Vi a galeria do Esphera e gostaria de agendar uma visita ao espaço.',
    highlights: [
      { title: 'Fotografias do local', text: 'Imagens relacionadas ao Esphera e sua estrutura, com curadoria a partir das fontes oficiais disponíveis.' },
      { title: 'Mais conteúdos em preparação', text: 'Novos registros serão incluídos após conferência de origem e autorização de uso.' },
      { title: 'Conheça pessoalmente', text: 'A visita presencial é a melhor forma de entender como o espaço pode receber seu evento.' },
    ],
    planning: [
      { title: 'Selecione a ocasião', text: 'Diga qual evento está planejando.' },
      { title: 'Conte sua ideia', text: 'Compartilhe o período e suas necessidades.' },
      { title: 'Solicite uma visita', text: 'A equipe avalia sua solicitação e confirma um horário para conhecer os ambientes.' },
    ],
  },
};

// A galeria possui uma página editorial própria em /galeria.
export const EXPERIENCE_SLUGS = Object.keys(experiences).filter((slug) => slug !== 'galeria');
