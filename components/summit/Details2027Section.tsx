import type { ReactNode } from 'react';

const thursdaySchedule = [
  { time: '6:30 AM', detail: 'Meet at The Space (breakfast burritos before the vans)' },
  { time: '7:00 AM', detail: 'Shuttles depart (resort TBD)' },
  { time: '2:00 PM', detail: 'Meet at the vans' },
  { time: '2:30 PM', detail: 'Head back' },
  { time: '5:00–8:00 PM', detail: 'Welcome happy hour at The Space (drinks and pizza)' },
];

const summitDaySchedule = [
  { time: '9:00–10:00 AM', detail: 'Doors open and breakfast' },
  { time: '10:00 AM–12:00 PM', detail: 'Stage programming / talks' },
  { time: '12:00–1:00 PM', detail: 'Lunch' },
  { time: '1:00–3:30 PM', detail: 'Workshops' },
  {
    time: '3:30–4:00 PM',
    detail: 'Close-out (Friday: lightning talks and awards; Saturday: casual wrap)',
  },
  { time: '4:00–6:00 PM', detail: 'Hang out at The Space (venue clears at 6:00 PM)' },
];

export function Details2027Section() {
  return (
    <section className="py-16 md:py-24 bg-[var(--background)] border-t border-[var(--card-border)]">
      <div className="section-container">
        <div className="mb-12">
          <span className="section-tag">[004]</span>
          <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wide mt-2">
            EVENT <span className="text-[var(--accent)]">DETAILS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
          <div className="space-y-6">
            <DetailBlock
              label="DATE"
              value="February 26–27, 2027"
              sub={
                <>
                  <p>Focused programming and workshops Feb 26–27. All times Mountain Time (MT).</p>
                  <DaySchedule
                    label="THU, FEB 25 · OPTIONAL SKI DAY + WELCOME HAPPY HOUR"
                    rows={thursdaySchedule}
                  />
                  <DaySchedule label="FRI, FEB 26 & SAT, FEB 27" rows={summitDaySchedule} />
                </>
              }
            />
            <DetailBlock
              label="TRAVEL"
              value="Fly in Thu, leave Sun"
              sub="Want to ski Thursday? Fly in Wednesday instead. Optional pre-summit ski day Feb 25: meet at The Space at 6:30 AM (breakfast burritos before the vans), shuttles depart at 7:00 AM, meet at the vans at 2:00 PM and head back at 2:30 PM. Resort TBD. Welcome happy hour at The Space, 5:00–8:00 PM (drinks and pizza)."
            />
            <DetailBlock
              label="TICKET"
              value="$350 USD"
              sub="Pay in fiat or bitcoin · includes meals, the Thursday welcome happy hour and evening hangs, and all sessions · purchase link sent after waitlist review. Tickets are non-transferable and non-refundable."
            />
            <DetailBlock
              label="STATUS"
              value="WAITLIST OPEN"
              sub="Tickets are invite-confirmed after we review your waitlist application."
            />
          </div>

          <div className="space-y-6">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-[var(--muted)]">VENUE</span>
              <p className="font-mono text-sm font-bold text-[var(--foreground)] mt-1">The Space — RiNo, Denver</p>
              <p className="text-[var(--muted)] text-xs mt-1">3700 N Franklin St, Denver, CO 80205</p>
            </div>

            {/* Map embed — keyless coordinate pin */}
            <div className="border border-[var(--card-border)] overflow-hidden">
              <iframe
                title="The Space — Summit Venue"
                src="https://www.google.com/maps?q=39.7683395586488,-104.96816299173025&z=15&output=embed"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-3 bg-[var(--card-background)] border border-[var(--card-border)] font-mono text-xs text-[var(--muted)] space-y-1">
              <p>
                <span className="text-[var(--accent)]">AIRPORT:</span> DEN — RTD A Line → 38th &amp;
                Blake (~7-min walk)
              </p>
              <p>
                <span className="text-[var(--accent)]">LODGING:</span> Catbird Hotel (~4-min walk),
                or anywhere in RiNo / downtown
              </p>
              <p>
                <span className="text-[var(--accent)]">NEIGHBORHOOD:</span> RiNo Art District
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailBlock({ label, value, sub }: { label: string; value: string; sub: ReactNode }) {
  return (
    <div>
      <span className="font-mono text-[10px] tracking-widest text-[var(--muted)]">{label}</span>
      <p className="font-mono text-base font-bold text-[var(--foreground)] mt-1">{value}</p>
      <div className="text-[var(--muted)] text-xs mt-1 leading-relaxed">{sub}</div>
    </div>
  );
}

function DaySchedule({
  label,
  rows,
}: {
  label: string;
  rows: { time: string; detail: string }[];
}) {
  return (
    <div className="mt-3">
      <p className="font-mono text-[10px] tracking-widest text-[var(--accent)]">{label}</p>
      <ul className="mt-1.5 space-y-1">
        {rows.map((row) => (
          <li key={row.time} className="grid grid-cols-[9rem_1fr] gap-x-2">
            <span className="font-mono whitespace-nowrap text-[var(--foreground)]">{row.time}</span>
            <span>{row.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
