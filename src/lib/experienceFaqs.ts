/** Perguntas realmente úteis para quem está avaliando cada modalidade.
 * Sem preços, capacidade, infraestrutura nem disponibilidade não confirmados. */
export interface ExperienceFaq {
  question: string;
  answer: string;
}

const common: ExperienceFaq[] = [
  { question: 'Como faço para conhecer o Esphera?', answer: 'Entre em contato, conte sobre seu evento e solicite uma visita. O horário precisa ser confirmado pela equipe.' },
  { question: 'Posso solicitar uma proposta personalizada?', answer: 'Sim. Informe a ocasião, o período desejado e o número aproximado de convidados. A equipe avalia as possibilidades.' },
  { question: 'Hospedagem e alimentação estão incluídas?', answer: 'Não necessariamente. Hospedagem, alimentação, equipe de cozinha e outros serviços dependem da modalidade e de uma proposta confirmada.' },
];

const bySlug: Record<string, ExperienceFaq[]> = {
  casamentos: [
    { question: "O Esphera realiza casamentos e mini weddings?", answer: "Sim. Oferecemos cenários ao ar livre, com oliveiras, natureza e uma sede acolhedora para cerimônias e recepções. O formato é alinhado com a equipe." },
    { question: "Posso realizar um mini wedding sem contratar hospedagem?", answer: "Há possibilidade de locar apenas o espaço em mini weddings. Em eventos maiores ou noturnos, pode ser necessária a locação integral do empreendimento, incluindo os domos." },
    { question: "Posso contratar meus próprios fornecedores?", answer: "O Esphera conta com estrutura gastronômica, parceiros de gastronomia e drinks e permite estudar propostas com fornecedores escolhidos pelo casal. Combine necessidades e condições com a equipe antes da contratação." },
    { question: "A hospedagem pode fazer parte do casamento?", answer: "Sim. Os oito domos geodésicos permitem planejar uma experiência de convivência antes e depois da celebração, conforme a modalidade e a disponibilidade." },
  ],
  'eventos-corporativos': [
    { question: 'Quais tipos de eventos empresariais podem ser realizados?', answer: 'O Esphera avalia confraternizações, encontros de equipes e eventos institucionais, conforme a proposta, a data e o perfil do grupo.' },
    { question: 'O espaço oferece recursos para apresentações e reuniões?', answer: 'As necessidades de internet, equipamentos audiovisuais, mobiliário e disposição dos ambientes devem ser informadas na solicitação. A equipe confirma o que poderá ser disponibilizado.' },
    { question: 'Como solicitar uma visita para organizar um evento corporativo?', answer: 'Informe o objetivo do encontro, uma estimativa de participantes e o período desejado. A equipe retorna para avaliar os detalhes e confirmar uma visita.' },
  ],
  'reunioes-empresariais': [
    { question: 'Posso organizar uma reunião estratégica fora do escritório?', answer: 'Sim, esse é um formato que pode ser avaliado para o Esphera, considerando os participantes, a duração e a configuração necessária.' },
    { question: 'Há equipamentos para reuniões?', answer: 'Informe antecipadamente suas necessidades de internet, apresentação, som e mobiliário. A equipe verifica a viabilidade para a data escolhida.' },
    { question: 'Como conhecer o ambiente antes da reunião?', answer: 'Solicite uma visita técnica e aguarde a confirmação de disponibilidade e horário pela equipe.' },
  ],
  'retiros-corporativos': [
    { question: 'O que é possível planejar em um retiro corporativo?', answer: 'Encontros de planejamento, integração e imersão podem ser avaliados conforme a duração e os objetivos do grupo.' },
    { question: 'A hospedagem faz parte do pacote?', answer: 'Não automaticamente. O uso dos domos depende de disponibilidade, modalidade e condições combinadas previamente.' },
    { question: 'Como consultar gastronomia e outros serviços?', answer: 'Envie o período, a estimativa de participantes e os serviços desejados. A equipe confirma a viabilidade e o que integra a proposta.' },
  ],
  aniversarios: [
    { question: 'O Esphera recebe aniversários e celebrações particulares?', answer: 'A equipe avalia celebrações e encontros particulares conforme o formato, o número de pessoas e a disponibilidade.' },
    { question: 'Posso escolher uma celebração ao ar livre?', answer: 'As áreas externas podem ser consideradas no planejamento. Horários, estrutura e alternativas em caso de mau tempo precisam ser alinhados.' },
    { question: 'Como receber uma proposta?', answer: 'Informe a ocasião, a data desejada, a estimativa de convidados e os serviços de interesse para avaliação da equipe.' },
  ],
  cerimonialistas: [
    { question: 'Cerimonialistas e produtores podem fazer uma visita técnica?', answer: 'Sim. Apresente seu trabalho e solicite um horário para conhecer os ambientes, sujeito à confirmação da equipe.' },
    { question: 'Quais informações devo enviar para avaliar um projeto?', answer: 'Compartilhe o tipo de evento, a estimativa de público, a data e as necessidades de montagem, fornecedores e operação.' },
    { question: 'Como funcionam as parcerias comerciais?', answer: 'As condições são tratadas individualmente e em privado com a equipe do Esphera, sem comissões ou benefícios presumidos.' },
  ],
  'o-espaco': [
    { question: "Quais ambientes podem compor meu evento?", answer: "Nossa sede principal, as áreas externas em meio à natureza e os domos oferecem diferentes possibilidades para criar uma experiência especial." },
    { question: "Qual é a capacidade do espaço?", answer: "Nossa sede conta com 240 m² de área coberta, com conforto para até 90 pessoas. Para eventos maiores, podemos integrar áreas externas e estruturas complementares, como toldos. A configuração é alinhada com a equipe." },
    { question: "Posso conhecer os domos durante a visita?", answer: "Claro! Agendando sua visita, você poderá conhecer nossos oito domos geodésicos e descobrir as possibilidades de hospedagem, conforme a organização da equipe." },
    { question: "O Esphera realiza casamentos e mini weddings?", answer: "Sim! Temos cenários encantadores para celebrações intimistas, com natureza, açudes, mata nativa e um pôr do sol inesquecível." },
    { question: "Preciso contratar hospedagem para realizar meu evento?", answer: "Não necessariamente. Eventos e hospedagem podem ser experiências independentes ou combinadas. Alguns formatos, especialmente eventos maiores ou noturnos, podem exigir a locação integral, incluindo os domos. A equipe confirma as condições na proposta." },
  ],
  gastronomia: [
    { question: 'O Esphera possui estrutura para gastronomia?', answer: 'O espaço possui parrilla uruguaia, forno a lenha e cozinha de apoio para eventos.' },
    { question: 'Alimentação e equipe de cozinha estão incluídas na locação?', answer: 'Não automaticamente. Cardápios, serviços, bebidas e equipe dependem do escopo da proposta e de confirmação prévia.' },
    { question: 'Posso combinar gastronomia com um casamento ou evento corporativo?', answer: 'Informe o tipo de evento e suas preferências. A equipe avalia a proposta gastronômica e os serviços possíveis para a ocasião.' },
  ],
};

export function getExperienceFaqs(slug: string): ExperienceFaq[] {
  return bySlug[slug] || common;
}
