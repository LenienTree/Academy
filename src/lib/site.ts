import { SUPPORT_EMAIL } from '@/data/academyData';

export const SITE_URL = 'https://lenienttreeacademy.com';
export const SITE_NAME = 'Lenienttree Academy';
export const SITE_DESCRIPTION =
  'Learn it live. Build it real. Live classes, offline internships and career guidance from founders and industry mentors.';

// Other ways people write the name, so search engines know they mean this academy.
const OTHER_NAMES = ['Lenient Tree Academy', 'LenientTree Academy'];

// Read by search engines on the home page:
// https://developers.google.com/search/docs/appearance/site-names
// https://developers.google.com/search/docs/appearance/structured-data/organization
export const SITE_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: [...OTHER_NAMES, 'lenienttreeacademy.com'],
    url: `${SITE_URL}/`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_NAME,
    alternateName: OTHER_NAMES,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo.png`,
    description: SITE_DESCRIPTION,
    email: SUPPORT_EMAIL,
  },
];
