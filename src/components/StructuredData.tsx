import { SITE_URL } from '@/lib/siteConfig';

const info = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': SITE_URL + '/#organization',
      name: 'Esphera Glamping Eventos',
      url: SITE_URL,
      telephone: '+55-51-99296-4192',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+55-51-99296-4192',
        contactType: 'sales',
        availableLanguage: 'pt-BR',
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': SITE_URL + '/#business',
      name: 'Esphera Glamping Eventos',
      url: SITE_URL,
      telephone: '+55-51-99296-4192',
      description: 'Espaço para casamentos, eventos corporativos, reuniões e celebrações na natureza em Gravataí, RS.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Estrada do Gravatá, 4800',
        addressLocality: 'Gravataí',
        addressRegion: 'RS',
        addressCountry: 'BR',
      },
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '14:00', closes: '18:00',
      }],
      parentOrganization: { '@id': SITE_URL + '/#organization' },
    },
    {
      '@type': 'EventVenue',
      '@id': SITE_URL + '/#venue',
      name: 'Esphera Glamping Eventos',
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Estrada do Gravatá, 4800',
        addressLocality: 'Gravataí',
        addressRegion: 'RS',
        addressCountry: 'BR',
      },
    },
    { '@type': 'WebSite', '@id': SITE_URL + '/#website', name: 'Esphera Glamping Eventos', url: SITE_URL, inLanguage: 'pt-BR' },
  ],
};

export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(info).replace(/</g, '\\u003c') }} />;
}
