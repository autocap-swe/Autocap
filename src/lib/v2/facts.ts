import type { Fact } from '@/components/ds';
import type { KpiTicker } from '@/lib/cms/kpi-ticker/types';

/** CMS key figures as figure + unit pairs for FactBand. The suffix (e.g. MSEK) joins the unit so figures stay on one line. */
export function kpiFacts(kpis: KpiTicker | null | undefined): Fact[] {
  return (kpis ?? []).map(kpi => ({
    value: `${kpi.prefix ?? ''}${kpi.value}`,
    unit: kpi.suffix ? `${kpi.suffix}\n${kpi.label}` : kpi.label,
  }));
}
