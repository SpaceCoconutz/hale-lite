/**
 * Hale Lite — rebrand this file first.
 * The paid template keeps the same file and adds the rest of the pages.
 * proUrl is the Hale Pro sales page.
 */
export const site = {
  name: 'Hale',
  tagline: 'Measured work, set in type.',
  description:
    'Hale is an independent design studio in Basel for identity, editorial, digital, and architectural work.',
  shortPitch: 'An independent studio in Basel for identity, books, websites, and the signs on buildings.',
  url: 'https://example.com',
  proUrl: 'https://spacecoconutz.github.io/hale-studio/',
  locale: 'en',
  email: 'hello@example.com',
  themeStorageKey: 'hale-theme',
  founded: '2016',
  copyrightYear: 2026,
  colophon: 'Hale Lite. Set in Instrument Serif, Plus Jakarta Sans, and JetBrains Mono.',
  address: {
    street: 'Rittergasse 8',
    postalCode: '4051',
    locality: 'Basel',
    country: 'Switzerland',
    countryCode: 'CH',
  },
  hours: [
    { label: 'Tuesday – Friday', value: '09:00–17:30 CET' },
    { label: 'Monday', value: 'By appointment' },
  ],
  nav: [{ href: '/work', label: 'Work' }],
  socials: [
    { label: 'Instagram', handle: '@hale.studio', href: 'https://example.com' },
    { label: 'Are.na', handle: 'hale', href: 'https://example.com' },
  ],
} as const;
