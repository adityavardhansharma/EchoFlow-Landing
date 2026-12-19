import { createMarkdownProcessor } from '@astrojs/markdown-remark';

const REPO = 'adityavardhansharma/EchoFlow';

export interface ChangelogEntry {
  tag: string;
  name: string;
  date: string;
  url: string;
  html: string;
}

interface GitHubRelease {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
}

// Release notes start at `#`; shift them under the page's own h1/h2.
function demoteHeadings(md: string): string {
  return md.replace(/^(#{1,4})(\s)/gm, (_, hashes: string, space: string) => `${hashes}##${space}`);
}

/** Fetched once at build time. A failed fetch renders the page with a link to GitHub instead. */
export async function loadChangelog(limit = 30): Promise<ChangelogEntry[]> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=${limit}`, { headers });
    if (!res.ok) throw new Error(`GitHub releases: ${res.status}`);
    const releases = (await res.json()) as GitHubRelease[];
    const md = await createMarkdownProcessor({ syntaxHighlight: false });

    const entries: ChangelogEntry[] = [];
    for (const r of releases) {
      if (r.draft || r.prerelease) continue;
      const { code } = await md.render(demoteHeadings(r.body ?? ''));
      entries.push({
        tag: r.tag_name,
        name: r.name || r.tag_name,
        date: r.published_at ?? '',
        url: r.html_url,
        html: code,
      });
    }
    return entries;
  } catch (error) {
    console.warn('[changelog] could not load releases:', error);
    return [];
  }
}
