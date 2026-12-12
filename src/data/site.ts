export const SITE_URL = 'https://www.mitrabehboudi.com';
export const CALENDLY_URL = 'https://calendly.com/mitratherapy/initial-therapy-session';
export const EMAIL = 'mitratherapy@gmail.com';
export const PHONE = '+16478647160';
export const PHONE_DISPLAY = '+1 647-864-7160';
export const LINKEDIN = 'https://www.linkedin.com/in/mitrabehboudi/';
export const INSTAGRAM = 'https://www.instagram.com/mitra_behboudi/';
export const YOUTUBE = 'https://www.youtube.com/@MitraBehboudi';
export const CRPO_PROFILE = 'https://my.crpo.ca/Portal/Content/Public-Register/Public-Register-Profile.aspx?ID=34914&ck=FF14027C-8564-4083-BE95-EA12331E4F2C';
export const PRACTICE_POSTAL_CODE = 'M2N 1H7';

// CRPO requires this exact designation for a registrant in the qualifying class.
export const TITLE_EN = 'Registered Psychotherapist (Qualifying)';
export const TITLE_FA = 'روان‌درمانگر ثبت‌شده (Qualifying)';

export type Lang = 'en' | 'fa';
export const PROFILE_PATHS = { en: '/about', fa: '/fa/about' } as const;
export const CONSULTATION = {
  en: { title: 'Free 15-minute consultation', book: 'Book a Free Consultation' },
  fa: { title: 'مشاوره رایگان ۱۵ دقیقه‌ای', book: 'رزرو مشاوره رایگان' },
} as const;

/** One JSON-LD graph shared by every page: the practice and the person. */
export function practiceGraph() {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#practice`,
      name: 'Mitra Behboudi Psychotherapy',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/mb.png`,
      image: `${SITE_URL}/mitra-behboudi.jpg`,
      telephone: PHONE,
      email: EMAIL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'North York',
        addressRegion: 'ON',
        postalCode: PRACTICE_POSTAL_CODE,
        addressCountry: 'CA',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: PHONE,
        email: EMAIL,
        availableLanguage: ['English', 'Persian'],
      },
      areaServed: [
        { '@type': 'City', name: 'Toronto' },
        { '@type': 'City', name: 'North York' },
        { '@type': 'City', name: 'Richmond Hill' },
        { '@type': 'City', name: 'Newmarket' },
        { '@type': 'City', name: 'Aurora' },
        { '@type': 'City', name: 'Markham' },
        { '@type': 'City', name: 'Vaughan' },
        { '@type': 'State', name: 'Ontario' },
      ],
      founder: { '@id': `${SITE_URL}/#mitra` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#mitra`,
      name: 'Mitra Behboudi',
      alternateName: 'میترا بهبودی',
      jobTitle: TITLE_EN,
      url: `${SITE_URL}${PROFILE_PATHS.en}`,
      image: `${SITE_URL}/mitra-behboudi.jpg`,
      knowsLanguage: ['en', 'fa'],
      worksFor: { '@id': `${SITE_URL}/#practice` },
      sameAs: [CRPO_PROFILE, LINKEDIN, INSTAGRAM, YOUTUBE],
    },
  ];
}
