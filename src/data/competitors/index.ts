import type { Competitor, CompetitorCategory } from './types';

const modules = import.meta.glob<{ default: Competitor }>('./entries/*.ts', { eager: true });

export const competitors: Competitor[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.name.localeCompare(b.name));

export function competitorsByCategory(category: CompetitorCategory): Competitor[] {
  return competitors.filter((c) => c.category === category);
}
