import type { Fact } from '@/components/ds';
import type { KpiTicker } from '@/lib/cms/kpi-ticker/types';

/** CMS key figures as figure + unit pairs for FactBand. */
export function kpiFacts(kpis: KpiTicker | null | undefined): Fact[] {
  return (kpis ?? []).map(kpi => ({
    value: `${kpi.prefix ?? ''}${kpi.value}${kpi.suffix ? ` ${kpi.suffix}` : ''}`,
    unit: kpi.label,
  }));
}
