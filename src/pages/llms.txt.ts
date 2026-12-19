import type { APIRoute } from 'astro';
import { SITE_URL, TAGLINE, GITHUB_REPO, absoluteUrl, pages, type PageSEO } from '../lib/seo';
import { competitors } from '../data/competitors';

const competitorPages: PageSEO[] = competitors.map((c) => ({
  path: `/alternatives/${c.slug}`,
  intent: 'comparison',
  ...c.seo,
}));

// llms.txt (https://llmstxt.org): a plain-markdown site map for AI assistants and answer engines.
const sections: [string, (p: PageSEO) => boolean][] = [
  ['Guides', (p) => p.path.startsWith('/guides')],
  ['Comparisons', (p) => p.path.startsWith('/alternatives')],
  ['Providers', (p) => p.path.startsWith('/providers/') || p.path === '/hugging-face-models'],
  ['Features', () => true],
];

export const GET: APIRoute = () => {
  const competitorPaths = new Set(competitorPages.map((p) => p.path));
  const remaining = [
    ...Object.values(pages).filter((p) => p.path !== '/' && !competitorPaths.has(p.path)),
    ...competitorPages,
  ];
  const lines = [
    '# EchoFlow',
    '',
    `> ${TAGLINE}`,
    '',
    'EchoFlow is free, MIT-licensed and made by Echo Labs. It has no EchoFlow account, backend or telemetry; chats, settings and API keys stay on the phone.',
    '',
    `- [Homepage](${SITE_URL}): overview`,
    `- [Download](${absoluteUrl('/download')}): latest APK from GitHub Releases, Android 7.0+`,
    `- [Source code](${GITHUB_REPO}): GitHub repository`,
    `- Contact: echoflow@echolabs.codes`,
  ];

  for (const [name, match] of sections) {
    const group = remaining.filter(match);
    for (const p of group) remaining.splice(remaining.indexOf(p), 1);
    if (!group.length) continue;
    lines.push('', `## ${name}`, '');
    for (const p of group) lines.push(`- [${p.title.split(' | ')[0]}](${absoluteUrl(p.path)}): ${p.description}`);
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
