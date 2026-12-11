export const SITE_URL = 'https://www.mitrabehboudi.com';
export const CALENDLY_URL = 'https://calendly.com/mitratherapy/initial-therapy-session';
export const EMAIL = 'mitratherapy@gmail.com';
export const PHONE = '+16478647160';
export const PHONE_DISPLAY = '+1 647-864-7160';
export const LINKEDIN = 'https://www.linkedin.com/in/mitrabehboudi/';
export const INSTAGRAM = 'https://www.instagram.com/mitra_bhb';

// CRPO requires this exact designation for a registrant in the qualifying class.
export const TITLE_EN = 'Registered Psychotherapist (Qualifying)';
export const TITLE_FA = 'روان‌درمانگر ثبت‌شده (Qualifying)';

export type Lang = 'en' | 'fa';

/** One JSON-LD graph shared by every page: the practice and the person. */
export function practiceGraph() {
  return [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#practice`,
      name: 'Mitra Behboudi Psychotherapy',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/mb.png`,
      image: `${SITE_URL}/mitra-behboudi.jpg`,
      telephone: PHONE,
      email: EMAIL,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5200 Yonge St',
        addressLocality: 'Toronto',
        addressRegion: 'ON',
        postalCode: 'M2L 2G6', // as on the old site: confirm it matches 5200 Yonge St
        addressCountry: 'CA',
      },
      areaServed: [
        { '@type': 'City', name: 'Toronto' },
        { '@type': 'City', name: 'North York' },
        { '@type': 'City', name: 'Richmond Hill' },
        { '@type': 'City', name: 'Vaughan' },
        { '@type': 'State', name: 'Ontario' },
      ],
      availableLanguage: ['English', 'Persian'],
      founder: { '@id': `${SITE_URL}/#mitra` },
      sameAs: [LINKEDIN, INSTAGRAM],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#mitra`,
      name: 'Mitra Behboudi',
      jobTitle: TITLE_EN,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/mitra-behboudi.jpg`,
      knowsLanguage: ['en', 'fa'],
      worksFor: { '@id': `${SITE_URL}/#practice` },
      sameAs: [LINKEDIN, INSTAGRAM],
    },
  ];
}
