import type { Workshop } from '@/lib/cms/workshop/types';
import { countByRegion, groupCompanies, regionOf } from './companies';

function workshop(name: string, region: string, yearAcquired = 2026): Workshop {
  return {
    id: name.length,
    name,
    slug: name,
    city: 'X',
    region,
    latitude: 0,
    longitude: 0,
    status: 'acquired',
    yearAcquired,
    localWebsite: '',
    description: '',
  };
}

const workshops = [
  workshop('Däckgruppen Solna', 'Stockholm'),
  workshop('Däckgruppen Bromma', 'Stockholm'),
  workshop('Tumba Gummiverkstad', 'Stockholm', 2025),
  workshop('Däckpoint i Mölndal', 'Västra Götaland', 2025),
  workshop("Verksta'n i Öxnered", 'Västra Götaland', 2025),
];

describe('companies (AC-V2-C1, AC-V2-C2)', () => {
  it('groups workshops into brands in a fixed order', () => {
    const companies = groupCompanies(workshops);
    expect(companies.map(c => c.key)).toEqual(['dackgruppen', 'tumba', 'dackpoint', 'oxnered']);
    expect(companies[0].workshops).toHaveLength(2);
  });

  it('places Stockholm in East and Västra Götaland in West/Central', () => {
    expect(regionOf(workshops[0])).toBe('east');
    expect(regionOf(workshops[3])).toBe('west');
    expect(countByRegion(workshops)).toEqual({ east: 3, west: 2 });
  });

  it('leaves out workshops that are not yet acquired', () => {
    const pending = { ...workshop('Däckpoint i Mölndal', 'Västra Götaland'), status: 'pending' as const };
    expect(groupCompanies([pending])).toEqual([]);
  });

  it('marks tire hotel for every company', () => {
    const companies = groupCompanies(workshops);
    expect(companies.every(c => c.tireHotel)).toBe(true);
  });

  it('keeps a workshop that matches no brand rule as a company of its own', () => {
    const newcomer = { ...workshops[0], id: 99, name: 'Nya Däck AB', slug: 'nya-dack', city: 'Borås', region: 'Västra Götaland' };
    const companies = groupCompanies([...workshops, newcomer]);
    const company = companies.find(c => c.key === 'nya-dack');
    expect(company?.name).toBe('Nya Däck AB');
    expect(company?.region).toBe('west');
    expect(company?.workshops).toEqual([newcomer]);
  });

  it('groups Mölnlycke Däck under its own brand, led by Peter Larsson', () => {
    const molnlycke = { ...workshops[0], id: 98, name: 'Mölnlycke Däck', slug: 'molnlycke-dack', city: 'Mölnlycke', region: 'Västra Götaland' };
    const company = groupCompanies([molnlycke]).find(c => c.key === 'molnlycke-dack');
    expect(company?.ledBy).toBe('Peter Larsson');
    expect(company?.region).toBe('west');
  });
});
