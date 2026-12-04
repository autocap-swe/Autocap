export interface GrowthMilestone {
  period: string;
  year?: number;
  description: string;
  status: 'completed' | 'target';
}

export interface InvestmentPillar {
  id: number;
  icon: string;
  title: string;
  description: string;
}
