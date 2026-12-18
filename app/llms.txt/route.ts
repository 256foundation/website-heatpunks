import { siteConfig } from '@/data/site';
import { pageList } from '@/data/pages';

export const dynamic = 'force-static';

// llms.txt — a curated, machine-readable map of the site for AI agents and
// answer engines. Format follows https://llmstxt.org.
// Generated from data/pages.ts + data/site.ts so it never drifts from the site.
export function GET(): Response {
  const base = siteConfig.url;
  const abs = (route: string) => (route === '/' ? base : `${base}${route}`);

  const pageLines = pageList
    .map((p) => `- [${p.title}](${abs(p.route)}): ${p.llmsSummary}`)
    .join('\n');

  const body = `# ${siteConfig.name}

> An independent community of builders turning Bitcoin mining heat into practical home and business heating. Fiscal steward: 256 Foundation (501(c)(3)).

${siteConfig.tagline}

## Pages
${pageLines}

## Community & external
- [Forum](${siteConfig.links.forum}): community discussion (Discourse)
- [Group chat / Telegram](${siteConfig.links.telegram})
- [X / Twitter](${siteConfig.links.twitter})
- [Nostr](${siteConfig.links.nostr})
- [256 Foundation](${siteConfig.foundation.community}): fiscal steward — a 501(c)(3) that hosts Hashrate Heatpunks infrastructure and tooling and holds the dedicated Hashrate Heatpunks Fund
- [${siteConfig.fund.buttonLabel}](${siteConfig.fund.url})

## Notes
- Hashrate Heatpunks is an independent community of builders. The 256 Foundation is its fiscal steward. Donations to the Hashrate Heatpunks Fund stay separate and go straight to Heatpunk work: community infrastructure, open-source heating resources, and community events including the Summit.
- Contact: ${siteConfig.contact.email}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
