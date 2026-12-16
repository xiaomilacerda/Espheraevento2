export const PHONE_DISPLAY = '+55 51 99296-4192';
export const WHATSAPP_NUMBER = '5551992964192';
export const FORM_URL = 'https://forms.gle/UuJibXZXSdTA6itW9';
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Estrada+do+Gravat%C3%A1%2C+4800%2C+Barro+Vermelho%2C+Gravata%C3%AD%2C+RS';

export function buildWhatsAppLink(message: string): string {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}

export const VISIT_MESSAGE =
  'Olá! Conheci o site do Esphera Glamping Eventos e gostaria de solicitar uma visita para conhecer o espaço.';

export interface NavItem { label: string; href: string; }

export const NAV_ITEMS: NavItem[] = [
  { label: 'O Esphera', href: '/o-espaco' },
  { label: 'Casamentos', href: '/casamentos' },
  { label: 'Corporativos', href: '/eventos-corporativos' },
  { label: 'Celebrações', href: '/aniversarios' },
  { label: 'Galeria', href: '/galeria' },
];

// Imagens reais, locais e otimizadas do acervo Esphera.
export const DOME_AERIAL = "/o-espaco/03-esphera-vista-aerea-propriedade.webp";
export const DOME_EXTERIOR = "/o-espaco/01-esphera-domo-vista-externa.webp";
export const IMAGES = {
  "hero": "/o-espaco/03-esphera-vista-aerea-propriedade.webp",
  "manifesto": "/eventos-corporativos-ambientacao/nova-area-convivencia.jpg",
  "wedding": "/casamentos/01-esphera-cerimonia-vista-geral.webp",
  "corporate": "/eventos-corporativos-ambientacao/07-esphera-encontro-corporativo-noturno.webp",
  "meeting": "/eventos-corporativos-ambientacao/04-esphera-salao-formato-auditorio.webp",
  "retreat": "/retiros-e-reunioes-ambientacao/02-esphera-experiencia-no-domo-ao-entardecer.webp",
  "birthday": "/photography/celebracoes/02-esphera-evento-ao-entardecer.webp",
  "dome": "/o-espaco/01-esphera-domo-vista-externa.webp",
  "domeInner": "/o-espaco/04-esphera-interior-domo.webp",
  "food": "/gastronomia/01-esphera-assador-na-parrilla.webp",
  "grill": "/gastronomia/03-esphera-equipe-preparando-alimentos.webp",
  "final": "/o-espaco/02-esphera-sede-vista-noturna.webp"
};
