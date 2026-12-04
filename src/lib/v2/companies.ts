import type { Workshop } from '@/lib/cms/workshop/types';

export type RegionKey = 'east' | 'west';

export interface Company {
  key: string;
  name: string;
  region: RegionKey;
  /** City shown in lists and on hover. */
  city: string;
  workshops: Workshop[];
  website?: string;
  imageUrl?: string;
  /** Earliest year a workshop in the company joined the group. */
  since?: number;
  founded?: number;
  /** Every workshop in the group runs a tire hotel (CEO, 2026-11-11). */
  tireHotel: boolean;
  /** Only people already named publicly on the site. */
  ledBy?: string;
  withinDackgruppen?: boolean;
}

interface CompanyRule {
  key: string;
  name: string;
  match: (workshop: Workshop) => boolean;
  city: string;
  ledBy?: string;
  founded?: number;
  withinDackgruppen?: boolean;
}

// Counties per region follow the regional organisation decided 2026-11-02 (border at Örebro).
const EAST_COUNTIES = ['Stockholm', 'Uppsala', 'Västmanland', 'Södermanland', 'Östergötland'];

export function regionOf(workshop: Workshop): RegionKey {
  return EAST_COUNTIES.includes(workshop.region) ? 'east' : 'west';
}

// Brand grouping of the workshops in the CMS. Facts beyond the CMS are limited to what is
// already published on the site or stated in the approved design sketch.
const RULES: CompanyRule[] = [
  {
    key: 'dackgruppen',
    name: 'Däckgruppen',
    match: w => w.name.startsWith('Däckgruppen'),
    city: 'Stockholm',
    ledBy: 'Fredrik Agrell, CEO',
  },
  {
    key: 'skanstull',
    name: 'Skanstulls Bil & Däck',
    match: w => w.name.startsWith('Skanstull'),
    city: 'Skarpnäck',
    founded: 1990,
  },
  {
    key: 'tumba',
    name: 'Tumba Gummiverkstad',
    match: w => w.name.startsWith('Tumba'),
    city: 'Tumba',
    withinDackgruppen: true,
  },
  {
    key: 'dackpoint',
    name: 'Däckpoint i Mölndal',
    match: w => w.name.startsWith('Däckpoint'),
    city: 'Mölndal',
    ledBy: 'Martin Cederberg',
  },
  {
    key: 'molndals-dackservice',
    name: 'Mölndals Däckservice',
    match: w => w.name === 'Mölndals Däckservice',
    city: 'Mölndal',
  },
  {
    key: 'molndals-bilverkstad',
    name: 'Mölndals Bilverkstad',
    match: w => w.name === 'Mölndals Bilverkstad',
    city: 'Mölndal',
  },
  {
    key: 'oxnered',
    name: "Verksta'n i Öxnered",
    match: w => w.name.includes('Öxnered'),
    city: 'Vänersborg',
    ledBy: 'Martin Tommysson',
  },  {
    key: 'molnlycke-dack',
    name: 'Mölnlycke Däck',
    match: w => w.name.startsWith('Mölnlycke Däck'),
    city: 'Mölnlycke',
    ledBy: 'Peter Larsson',
  },
];

/**
 * Groups acquired workshops into the local brands, in the fixed brand order. A workshop that
 * matches no rule becomes a company of its own, so a new acquisition never disappears from
 * the site just because nobody has added a rule for it yet.
 */
export function groupCompanies(workshops: Workshop[]): Company[] {
  const acquired = workshops.filter(w => w.status === 'acquired');
  const unmatched = acquired.filter(w => !RULES.some(rule => rule.match(w)));
  const rules: CompanyRule[] = [
    ...RULES,
    ...unmatched.map(w => ({ key: w.slug, name: w.name, match: (x: Workshop) => x === w, city: w.city })),
  ];
  return rules.map(rule => {
    const own = acquired.filter(rule.match).sort((a, b) => a.name.localeCompare(b.name, 'sv'));
    const first = own[0];
    return {
      key: rule.key,
      name: rule.name,
      region: first ? regionOf(first) : 'east',
      city: rule.city,
      workshops: own,
      website: first?.localWebsite || undefined,
      imageUrl: own.find(w => w.imageUrl)?.imageUrl,
      since: own.length ? Math.min(...own.map(w => w.yearAcquired)) : undefined,
      founded: first?.yearFounded ?? rule.founded,
      tireHotel: true,
      ledBy: rule.ledBy,
      withinDackgruppen: rule.withinDackgruppen,
    };
  }).filter(company => company.workshops.length > 0);
}

export function countByRegion(workshops: Workshop[]): Record<RegionKey, number> {
  const acquired = workshops.filter(w => w.status === 'acquired');
  return {
    east: acquired.filter(w => regionOf(w) === 'east').length,
    west: acquired.filter(w => regionOf(w) === 'west').length,
  };
}
