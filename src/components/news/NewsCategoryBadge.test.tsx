import { render, screen } from '@testing-library/react';
import { NewsCategoryBadge } from './NewsCategoryBadge';

jest.mock('next-intl', () => {
  const en = jest.requireActual('../../../messages/en.json');
  return {
    useTranslations: (namespace: string) => (key: string) =>
      namespace
        .split('.')
        .reduce((node: Record<string, unknown>, part) => node[part] as Record<string, unknown>, en)[
        key
      ],
  };
});

describe('NewsCategoryBadge', () => {
  it('shows the translated category as a red label', () => {
    render(<NewsCategoryBadge category="Press Release" />);
    const badge = screen.getByText('Press Release');
    expect(badge).toHaveClass('t-eyebrow', 'text-red');
  });

  it('labels company news', () => {
    render(<NewsCategoryBadge category="Company News" />);
    expect(screen.getByText('Company News')).toBeInTheDocument();
  });
});
