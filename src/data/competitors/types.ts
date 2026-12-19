import type { NavLink } from '../../lib/navigation';

export type CompetitorCategory = 'byok' | 'multi-agent' | 'research' | 'mobile';

export const CATEGORY_LABELS: Record<CompetitorCategory, string> = {
  byok: 'BYOK and multi-model chat apps',
  'multi-agent': 'Multi-agent and group-chat tools',
  research: 'AI research and autonomous agents',
  mobile: 'Mobile and conversational AI apps',
};

/**
 * One comparison page under /alternatives/<slug>. Strings marked "HTML" may contain inline
 * markup (<strong>, <a>, <em>); everything is authored by us, never user input.
 */
export interface Competitor {
  slug: string;
  name: string;
  /** Who makes it, e.g. "OpenAI" or "open-source community". */
  maker: string;
  category: CompetitorCategory;
  /** Month the facts were last checked, e.g. "December 2026". */
  verified: string;
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
  };
  heading: string;
  lead: string;
  /** HTML paragraphs: what the product is and who it is for. */
  overview: string[];
  /** HTML: pricing as published by the vendor, with the month checked. */
  pricing: string;
  /** e.g. "Web, Windows, macOS, Linux, iOS, Android" */
  platforms: string;
  rows: { label: string; echoflow: string; competitor: string }[];
  /** Where EchoFlow is the better choice, strongest first. */
  advantages: { title: string; body: string }[];
  /** Honest: where the competitor is the better pick. */
  theirStrengths: string[];
  /** HTML paragraph each. */
  chooseEchoFlow: string;
  chooseThem: string;
  faqs: { question: string; answer: string }[];
  /** Vendor pages used to check the facts above. */
  sources: { label: string; url: string }[];
  related: NavLink[];
}
