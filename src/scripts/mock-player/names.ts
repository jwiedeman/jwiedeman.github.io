/**
 * Short labels for what a mapped event becomes at each vendor. Used by the
 * event reference table (build time) and the event console (browser), so both
 * always say the same thing.
 */
import type { Mapped } from './mappers';

export function vendorEventName(destId: string, m: Mapped | null): string {
  if (!m) return '—';
  const p = m.payload as Record<string, any>;
  switch (destId) {
    case 'gtm':
      return p.event;
    case 'ga4':
      return p.name ?? m.call.split('(')[0] + "('consent')";
    case 'adobe_aa':
      return p.events ? `s.tl · ${p.events}` : 's.t() page view';
    case 'adobe_media':
      return p.xdm?.eventType ?? m.call.split('(')[1]?.split(',')[0].replace(/'/g, '') ?? '—';
    case 'segment':
      return p.event ?? (p.type ? `${p.type}()` : m.call.split('(')[0]);
    case 'tealium':
      return p.tealium_event ?? m.call.split('(')[0];
  }
  return '—';
}
