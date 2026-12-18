import { siteConfig } from '@/data/site';
import { FiscalStewardNote } from '@/components/shared/FiscalStewardNote';

const impacts = [
  {
    key: 'COMMUNITY_INFRASTRUCTURE',
    label: 'COMMUNITY INFRASTRUCTURE',
    description: 'The forum, site, and tooling that keep builders connected',
  },
  {
    key: 'OPEN_SOURCE_RESOURCES',
    label: 'OPEN-SOURCE HEATING RESOURCES',
    description: 'Guides, documentation, and educational materials anyone can use',
  },
  {
    key: 'COMMUNITY_EVENTS',
    label: 'COMMUNITY EVENTS & SUMMIT',
    description: 'The Heatpunk Summit and gatherings that bring builders together',
  },
];

export function DonateSection() {
  return (
    <section className="py-16 md:py-24 bg-[var(--background-alt)] border-t border-[var(--card-border)]">
      <div className="section-container">
        <div className="mb-8">
          <span className="section-tag">[004]</span>
          <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wide mt-2 mb-4">
            SUPPORT THE <span className="text-[var(--accent)]">MISSION</span>
          </h2>
          <FiscalStewardNote className="text-[var(--muted)] max-w-2xl leading-relaxed mb-4" />
          <p className="text-[var(--muted)] max-w-2xl leading-relaxed">
            Every donation to the Hashrate Heatpunks Fund directly funds:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mb-8">
          {impacts.map((item) => (
            <div
              key={item.key}
              className="bg-[var(--card-background)] border border-[var(--card-border)] p-4 border-l-2 border-l-[var(--accent)]"
            >
              <p className="font-mono text-xs text-[var(--terminal-color)] mb-1">
                &gt; {item.label}
              </p>
              <p className="text-sm text-[var(--muted)]">{item.description}</p>
            </div>
          ))}
        </div>

        <p className="font-mono text-xs text-[var(--muted)] mb-6">
          Tax-deductible for US donors. USD &amp; Bitcoin accepted via Zaprite.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={siteConfig.fund.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            <span className="relative z-10">DONATE TO THE HASHRATE HEATPUNKS FUND ↗</span>
            <span className="btn-heat" />
          </a>
          <a
            href={siteConfig.foundation.community}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            LEARN ABOUT THE 256 FOUNDATION ↗
          </a>
        </div>
      </div>
    </section>
  );
}
