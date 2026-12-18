import { siteConfig } from '@/data/site';

interface FiscalStewardNoteProps {
  className?: string;
  linkClassName?: string;
}

export function FiscalStewardNote({
  className,
  linkClassName = 'text-[var(--accent)] hover:text-[var(--accent-light)] transition-colors',
}: FiscalStewardNoteProps) {
  return (
    <p className={className}>
      Hashrate Heatpunks is an independent community of builders. The{' '}
      <a
        href={siteConfig.foundation.community}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        256 Foundation
      </a>
      , a 501(c)(3) nonprofit, is our fiscal steward. It hosts our infrastructure and tooling and holds a dedicated Hashrate Heatpunks Fund, so donations to this community stay separate and go straight to Heatpunk work.
    </p>
  );
}
