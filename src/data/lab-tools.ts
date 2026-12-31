// Listing for the Lab Tools page.
export const labTools = [
  {
    title: 'Infrasight',
    href: '/lab/tools/infrasight/',
    description: 'See the CMS, analytics, hosting and other technologies a website runs. Includes studies from the scan index.',
  },
  {
    title: 'Astrology Calculator',
    href: '/lab/tools/astrology-calculator/',
    description: 'Sky map, birth chart and transits for any place and minute from 1900 to 2100, calculated in the browser.',
  },
  {
    title: 'Mock Player',
    href: '/lab/analytics/tools/mock-player/',
    description: 'Instrumented video player for practicing media analytics. Part of the Analytics section.',
  },
].map((e) => ({ ...e, kind: 'Tool' }));
