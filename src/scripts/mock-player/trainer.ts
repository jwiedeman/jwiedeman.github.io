/**
 * Trainer: wires the player, features, identity, vendors, and play plans to
 * the page: control panel, event console (per-vendor calls and network
 * requests), QoE + identity readouts, and the public window API.
 */
import catalogData from '../../data/mock-player-catalog.json';
import { EVENT_CATALOG, type CanonicalEvent, type EventCategory } from './events';
import { DESTINATIONS, type Destination, type Mapped, type Req } from './mappers';
import { MockPlayer, type AdSchedule, type CatalogItem, type ErrorKind, type FormFactor } from './player';
import { CONNECTIONS, LOCATIONS, POPS, type BeaconTiming } from './network';
import { Features, type FeatureFlags } from './features';
import { CAMPAIGNS, Identity } from './identity';
import { vendorEventName } from './names';
import { PLANS, PlanRunner, type PlanCtx } from './playbooks';

declare global {
  interface Window {
    dataLayer: unknown[];
    mockPlayer: unknown;
  }
}

const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

const MAX_ROWS = 500;
const VENDOR_DESTS = DESTINATIONS.filter((d) => d.id !== 'gtm');

interface NetRow {
  e: CanonicalEvent;
  dest: (typeof DESTINATIONS)[number];
  m: Mapped;
  req: Req;
  timing: BeaconTiming | null;
  path: string;
}

export function initTrainer() {
  const host = $('#mp-player');
  const identity = new Identity();
  const player = new MockPlayer(host, catalogData as CatalogItem[]);
  player.bus.contextProvider = () => identity.context();
  const features = new Features(player, identity, $('#mpt-companion'));
  // Undecided consent counts as no ad consent (GDPR-style default).
  player.adsPersonalized = identity.consent.advertising;
  const page = $('.mpt');

  /* One mapping per event and vendor, so the list, the detail, the request log,
     and the export all show the same hit. */
  const mapCache = new WeakMap<CanonicalEvent, Map<string, Mapped | null>>();
  const mapFor = (d: Destination, e: CanonicalEvent) => {
    let byDest = mapCache.get(e);
    if (!byDest) mapCache.set(e, (byDest = new Map()));
    if (!byDest.has(d.id)) byDest.set(d.id, d.map(e));
    return byDest.get(d.id)!;
  };

  /* Controls that small players have no room for move into the settings menu. */
  player.menuGroups.push({
    label: 'More controls',
    className: 'is-compact-only',
    items: () => {
      const items = [
        { label: 'Back 10 seconds', pressed: false, onClick: () => player.skip(-10) },
        { label: 'Forward 10 seconds', pressed: false, onClick: () => player.skip(10) },
        { label: 'Previous video', pressed: false, onClick: () => player.previous() },
        { label: 'Next video', pressed: false, onClick: () => player.next() },
        { label: 'Volume up', pressed: false, onClick: () => player.setVolume(player.video.volume + 0.1) },
        { label: 'Volume down', pressed: false, onClick: () => player.setVolume(player.video.volume - 0.1) },
      ];
      if (player.item?.captions) items.push({ label: 'Captions', pressed: player.captions, onClick: () => player.toggleCaptions() });
      if (player.formFactor !== 'ctv') {
        items.push({ label: 'Mini-player', pressed: player.miniPlayer, onClick: () => player.toggleMini() });
        items.push({ label: 'Picture-in-picture', pressed: player.pip, onClick: () => player.togglePip() });
      }
      if (player.formFactor === 'desktop') items.push({ label: 'Theater mode', pressed: player.theater, onClick: () => player.toggleTheater() });
      if (player.formFactor === 'mobile' || player.formFactor === 'tablet') items.push({ label: 'Rotate device', pressed: false, onClick: () => player.rotate() });
      return items;
    },
  });

  /* ---------------- dataLayer + DOM event ---------------- */
  window.dataLayer = window.dataLayer || [];
  player.bus.on((e) => {
    window.dataLayer.push(mapFor(DESTINATIONS[0], e)!.payload);
    window.dispatchEvent(new CustomEvent('mockplayer:event', { detail: e }));
  });

  /* ---------------- device ---------------- */
  const stage = $('.mpt__stage');
  const playlist = $('.mp__playlist', host);
  function setFormFactor(ff: FormFactor) {
    player.setFormFactor(ff);
    identity.deviceType = ff === 'ctv' ? 'smart_tv' : ff === 'embed' ? 'desktop' : ff;
    stage.dataset.ff = ff;
    $$('[data-ff]', $('.mpt__devices')).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ff === ff)));
    $('.mpt__remote').hidden = ff !== 'ctv';
    $('[data-action="rotate"]').toggleAttribute('disabled', !(ff === 'mobile' || ff === 'tablet'));
    stage.dataset.orientation = player.orientation;
    // Phone and tablet frames show the playlist under the video, like an app would.
    const inFrame = ff === 'mobile' || ff === 'tablet';
    (inFrame ? host : $('#mpt-videos')).append(playlist);
    $('#mpt-videos-note').hidden = !inFrame;
  }
  $$('[data-ff]', $('.mpt__devices')).forEach((b) => (b.onclick = () => setFormFactor(b.dataset.ff as FormFactor)));
  $('[data-action="rotate"]').onclick = () => {
    player.rotate();
    stage.dataset.orientation = player.orientation;
  };
  player.bus.on((e) => {
    if (e.event === 'orientation_change') stage.dataset.orientation = player.orientation;
  });
  host.addEventListener('mp:theater', (e) => page.classList.toggle('is-theater', (e as CustomEvent).detail));
  $$('[data-key]', $('.mpt__remote')).forEach((b) => {
    b.onmousedown = (e) => e.preventDefault();
    b.onclick = () => {
      if (!host.contains(document.activeElement)) player.focusFirstControl();
      player.handleRemote(b.dataset.key!);
    };
  });

  /* ---------------- network ---------------- */
  const net = $<HTMLSelectElement>('#mpt-network');
  const loc = $<HTMLSelectElement>('#mpt-location');
  const route = $<HTMLSelectElement>('#mpt-route');
  net.innerHTML = CONNECTIONS.map((n) => `<option value="${n.id}">${n.label}</option>`).join('');
  loc.innerHTML = LOCATIONS.map((l) => `<option value="${l.id}">${l.label}</option>`).join('');
  route.innerHTML = [`<option value="auto">Nearest CDN edge</option>`, ...POPS.map((p) => `<option value="${p.id}">Force ${p.label}</option>`), `<option value="origin">No CDN (origin, us-east-1)</option>`].join('');
  net.onchange = () => player.setNetwork(net.value);
  loc.onchange = () => player.setLocation(loc.value);
  route.onchange = () => player.setRouting(route.value);
  const pathBox = $('#mpt-path');
  const renderPath = () => {
    const p = player.net.path;
    net.value = p.connection.id;
    loc.value = p.location.id;
    route.value = p.routing;
    identity.connectionType = p.connection.id;
    identity.geo = p.location.label;
    const kbps = (k: number) => (k >= 1000 ? `${(k / 1000).toFixed(k >= 100000 ? 0 : 1)} Mbps` : `${Math.round(k)} kbps`);
    const rows: [string, string][] = [
      ['Viewer', `${p.location.label} · ${p.connection.label}`],
      ['Served from', `${p.server.label}${p.serverKind === 'origin' ? ' (cache miss)' : ''}`],
      ['Distance', `${p.distanceKm.toLocaleString()} km`],
      ['Round trip', `${p.rttMs} ms`],
      ['Packet loss', `${p.lossPct}%`],
      ['Link', kbps(p.linkKbps)],
      ['Usable (1 TCP flow)', kbps(p.throughputKbps)],
      ['First byte (new conn.)', `${Math.round(p.rttMs * 4)} ms`],
    ];
    pathBox.innerHTML = rows.map(([k]) => `<dt>${k}</dt><dd></dd>`).join('');
    pathBox.querySelectorAll('dd').forEach((dd, i) => (dd.textContent = rows[i][1]));
    const note = p.location.note ?? '';
    $('#mpt-path-note').textContent = note;
  };
  player.bus.on((e) => {
    if (e.event === 'network_change') renderPath();
  });
  renderPath();

  /* ---------------- ads + features + gates ---------------- */
  const syncToggles = () => {
    $$<HTMLInputElement>('[data-ad]').forEach((c) => (c.checked = Boolean(player.schedule[c.dataset.ad as keyof AdSchedule])));
    $$<HTMLInputElement>('[data-flag]').forEach((c) => (c.checked = Boolean(features.flags[c.dataset.flag as keyof FeatureFlags])));
    $<HTMLSelectElement>('#mpt-pod').value = String(player.schedule.podSize);
  };
  $$<HTMLInputElement>('[data-ad]').forEach((c) => {
    c.onchange = () => ((player.schedule as unknown as Record<string, boolean>)[c.dataset.ad!] = c.checked);
  });
  $$<HTMLInputElement>('[data-flag]').forEach((c) => {
    c.onchange = () => {
      features.setFlag(c.dataset.flag as keyof FeatureFlags, c.checked);
      if (c.dataset.flag === 'companion') features.refreshCompanion();
    };
  });
  const pod = $<HTMLSelectElement>('#mpt-pod');
  pod.onchange = () => (player.schedule.podSize = Number(pod.value));
  $$('[data-action="reload"]').forEach((b) => (b.onclick = () => player.load(player.index, { autoplay: false, reason: 'reload' })));
  $$('[data-error]').forEach((b) => (b.onclick = () => player.injectError(b.dataset.error as ErrorKind)));

  /* ---------------- identity + consent ---------------- */
  const idBox = $('#mpt-identity');
  const renderIdentity = () => {
    const u = identity.user();
    const pg = identity.page();
    const rows: [string, string][] = [
      ['Anonymous ID', u.anonymousId],
      ['User ID', u.userId ?? '—'],
      ['Tier', u.tier],
      ['GA client ID', u.gaClientId],
      ['Adobe ECID', `${u.ecid.slice(0, 10)}…`],
      ['Session', `#${u.sessionNumber} · ${u.analyticsSessionId}`],
      ['Visitor', u.isNewVisitor ? 'new' : 'returning'],
      ['A/B variant', u.experiment.variant],
      ['Campaign', pg.campaign ? `${pg.campaign.source} / ${pg.campaign.medium} / ${pg.campaign.name}` : '(direct)'],
      ['Device', `${pg.deviceType} · ${pg.browser} · ${pg.os}`],
      ['Locale', `${pg.language} · ${pg.timezone}`],
      ['Consent', u.consent.decided ? `analytics ${u.consent.analytics ? '✓' : '✗'} · ads ${u.consent.advertising ? '✓' : '✗'} · personal ${u.consent.personalization ? '✓' : '✗'}` : 'not decided'],
    ];
    idBox.innerHTML = rows.map(([k]) => `<dt>${k}</dt><dd></dd>`).join('');
    idBox.querySelectorAll('dd').forEach((dd, i) => (dd.textContent = rows[i][1]));
    $<HTMLButtonElement>('[data-action="signin"]').hidden = !!u.userId;
    $<HTMLButtonElement>('[data-action="signout"]').hidden = !u.userId;
    $$<HTMLInputElement>('#mpt-consent [data-consent]').forEach((c) => (c.checked = Boolean(u.consent[c.dataset.consent as 'analytics'])));
    $<HTMLSelectElement>('#mpt-variant').value = u.experiment.variant;
    const camp = Object.entries(CAMPAIGNS).find(([, v]) => v.name === pg.campaign?.name)?.[0] ?? '';
    $<HTMLSelectElement>('#mpt-campaign').value = camp;
  };
  identity.onChange(renderIdentity);
  player.bus.on((e) => {
    if (['sign_in', 'sign_out', 'consent_update', 'identity_reset', 'campaign_arrival'].includes(e.event)) renderIdentity();
  });
  $('[data-action="signin"]').onclick = () => features.signIn('panel');
  $('[data-action="signout"]').onclick = () => features.signOut();
  $('[data-action="new-visitor"]').onclick = () => {
    features.signOut();
    identity.reset();
    player.emit('identity_reset', {});
    player.emit('page_view', { trigger: 'new_visitor' });
    player.load(player.index, { reason: 'new_visitor' });
  };
  $<HTMLSelectElement>('#mpt-campaign').onchange = (e) => {
    const v = (e.target as HTMLSelectElement).value;
    identity.setCampaign(v || null);
    player.emit('campaign_arrival', { campaign: v || '(direct)' });
  };
  $<HTMLSelectElement>('#mpt-variant').onchange = (e) => identity.setVariant((e.target as HTMLSelectElement).value);
  $('[data-action="save-consent"]').onclick = () => {
    const pick = (k: string) => $<HTMLInputElement>(`#mpt-consent [data-consent="${k}"]`).checked;
    features.setConsent({ analytics: pick('analytics'), advertising: pick('advertising'), personalization: pick('personalization') }, 'preference_center');
  };
  $('[data-action="reset-consent"]').onclick = () => {
    identity.clearConsent();
    player.adsPersonalized = false;
    player.load(player.index, { reason: 'consent_reset' });
    player.toast('Consent cleared: the banner shows on next play');
  };

  /* ---------------- console ---------------- */
  const list = $('#mpt-log');
  const detail = $('#mpt-detail');
  const readable = $('#mpt-readable');
  const detailHeading = $('#mpt-detail-h');
  const followBtn = $<HTMLButtonElement>('[data-action="follow"]');
  let tab = 'canonical';
  let paused = false;
  let query = '';
  const hidden = new Set<EventCategory>();
  type Selection = { kind: 'event'; e: CanonicalEvent } | { kind: 'net'; r: NetRow };
  /** What the viewer picked. null = the detail follows the newest event. */
  let selected: Selection | null = null;
  let shown: Selection | null = null;
  const markers: { afterSeq: number; text: string; cls: string }[] = [];
  const netRows: NetRow[] = [];

  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  /* Category filter */
  const categories = Array.from(new Set(Object.values(EVENT_CATALOG).map((m) => m.category)));
  const chipBox = $('#mpt-cats');
  const chips = new Map<EventCategory, HTMLButtonElement>();
  const applyFilter = () => {
    for (const [cat, b] of chips) b.setAttribute('aria-pressed', String(!hidden.has(cat)));
    const cats = hidden.size ? `showing ${categories.length - hidden.size} of ${categories.length} categories` : 'showing every category';
    $('#mpt-filter-state').textContent = query ? `${cats}, matching "${query}"` : cats;
    rerender();
  };
  for (const cat of categories) {
    const b = el('button', '', cat);
    b.type = 'button';
    b.dataset.cat = cat;
    b.setAttribute('aria-pressed', 'true');
    b.onclick = () => {
      hidden.has(cat) ? hidden.delete(cat) : hidden.add(cat);
      applyFilter();
    };
    chips.set(cat, b);
    chipBox.append(b);
  }
  $('[data-action="cats-all"]').onclick = () => {
    hidden.clear();
    applyFilter();
  };
  $('[data-action="cats-none"]').onclick = () => {
    categories.forEach((c) => hidden.add(c));
    applyFilter();
  };

  const dest = (id: string) => DESTINATIONS.find((d) => d.id === id)!;
  const visible = (e: CanonicalEvent) => !hidden.has(e.category) && (!query || `${e.event} ${JSON.stringify(e.params)}`.toLowerCase().includes(query));

  function collectNet(e: CanonicalEvent) {
    const p = player.net.path;
    for (const d of VENDOR_DESTS) {
      const m = mapFor(d, e);
      if (!m?.request || m.blocked) continue;
      const bytes = m.request.url.length + (m.request.body ? JSON.stringify(m.request.body).length : 0) + 400; // + headers
      netRows.push({ e, dest: d, m, req: m.request, timing: player.net.beacon(d.id, bytes), path: `${p.location.label} · ${p.connection.label}` });
    }
    if (netRows.length > 3000) netRows.splice(0, netRows.length - 3000);
  }

  /* Plain-language helpers */
  const description = (e: CanonicalEvent) => EVENT_CATALOG[e.event]?.description ?? '';
  const firstSentence = (text: string) => text.split(/\.\s+(?=[A-Z])/)[0].replace(/\.$/, '');
  const clock = (e: CanonicalEvent, ms = false) => {
    const t = new Date(e.timestamp);
    return t.toLocaleTimeString([], { hour12: false }) + (ms ? `.${String(t.getMilliseconds()).padStart(3, '0')}` : '');
  };
  /** The one parameter that says what happened, shown next to the event name. */
  const keyValue = (e: CanonicalEvent): string => {
    const p = e.params;
    switch (e.event) {
      case 'milestone':
        return `${p.percent}%`;
      case 'ad_quartile':
        return `${p.quartile}%`;
      case 'buffer_end':
      case 'slate_end':
        return `${p.durationMs} ms`;
      case 'seek_complete':
        return `to ${p.to} s`;
      case 'rate_change':
        return `to ${p.to}×`;
      case 'bitrate_change':
      case 'volume_change':
      case 'network_change':
      case 'form_factor_change':
      case 'orientation_change':
      case 'audio_track_change':
        return `to ${p.to}`;
      case 'error':
      case 'error_recovered':
        return String(p.code ?? '');
      case 'gate_shown':
      case 'gate_passed':
      case 'gate_failed':
      case 'gate_dismissed':
      case 'slate_start':
      case 'pip_enter':
      case 'pip_exit':
        return String(p.type ?? '').replace(/_/g, ' ');
      case 'chapter_start':
      case 'chapter_complete':
      case 'chapter_skip':
        return String(p.chapterName ?? '');
    }
    return '';
  };

  /** What a vendor would do with this event, in one or two words. */
  const outcome = (d: Destination, m: Mapped | null): { text: string; s: string } => {
    if (!m) return { text: 'No call', s: '' };
    if (m.blocked) return { text: 'Blocked', s: 'bad' };
    if (m.request) return { text: 'Request', s: 'ok' };
    return { text: d.id === 'gtm' ? 'dataLayer push' : 'Library call only', s: 'ok' };
  };
  const stateBadge = (text: string, s: string) => {
    const n = el('span', 'mpt__state', text);
    if (s) n.dataset.s = s;
    return n;
  };
  const delivery = (t: BeaconTiming | null): { text: string; s: string } => {
    if (!t) return { text: '', s: '' };
    if (t.status === 'dropped' || t.status === 'queued') return { text: t.status, s: 'bad' };
    if (t.status === 'delivered') return { text: `delivered ${t.latencyMs} ms`, s: 'ok' };
    return { text: `${t.status} ${t.latencyMs} ms`, s: 'warn' };
  };

  function rowShell(e: CanonicalEvent, isSelected: boolean, onPick: () => void) {
    const li = el('li', 'mpt__row');
    li.dataset.cat = e.category;
    li.dataset.seq = String(e.seq);
    const b = el('button', 'mpt__rowbtn');
    b.type = 'button';
    b.onclick = () => {
      onPick();
      list.querySelectorAll('.is-selected').forEach((n) => {
        n.classList.remove('is-selected');
        n.querySelector('button')?.removeAttribute('aria-current');
      });
      li.classList.add('is-selected');
      b.setAttribute('aria-current', 'true');
      showDetail();
    };
    if (isSelected) {
      li.classList.add('is-selected');
      b.setAttribute('aria-current', 'true');
    }
    li.append(b);
    return { li, b };
  }

  function eventRow(e: CanonicalEvent) {
    const { li, b } = rowShell(e, selected?.kind === 'event' && selected.e === e, () => (selected = { kind: 'event', e }));
    const name = el('span', 'mpt__ev', e.event);
    const kv = keyValue(e);
    if (kv) name.append(' ', el('em', '', kv));
    let line = firstSentence(description(e));
    if (tab !== 'canonical') {
      const m = mapFor(dest(tab), e);
      if (!m) {
        li.classList.add('is-unsent');
        line = 'No call for this event';
      } else {
        line = m.blocked ?? `→ ${vendorEventName(tab, m)}`;
      }
    }
    b.append(el('span', 'mpt__cat', e.category), name, el('span', 'mpt__ts', clock(e)), el('span', 'mpt__call', line));
    return li;
  }

  function netRow(r: NetRow) {
    const { li, b } = rowShell(r.e, selected?.kind === 'net' && selected.r === r, () => (selected = { kind: 'net', r }));
    li.dataset.vendor = r.dest.id;
    const u = new URL(r.req.url);
    const d = delivery(r.timing);
    const status = stateBadge(d.text, d.s);
    status.classList.add('mpt__ts');
    b.append(el('span', 'mpt__cat', r.e.category), el('span', 'mpt__ev', `${r.dest.label}: ${r.e.event}`), status, el('span', 'mpt__call', `${r.req.method} ${u.host}${u.pathname}`));
    return li;
  }

  const markerRow = (text: string, cls: string) => el('li', `mpt__marker ${cls}`, text);

  /* ---------------- selected event ---------------- */
  function describeRequest(req: Req) {
    const u = new URL(req.url);
    const lines = [`${req.method} ${u.origin}${u.pathname}`];
    if ([...u.searchParams].length) {
      lines.push('', '// query parameters');
      for (const [k, v] of u.searchParams) lines.push(`${k.padEnd(22)} ${v}`);
    }
    if (req.body !== undefined) lines.push('', '// body', JSON.stringify(req.body, null, 2));
    return lines.join('\n');
  }

  const STATUS_NOTE: Record<string, string> = {
    dropped: ' (this hit never reaches the vendor)',
    queued: ' (stored; sent when the connection returns)',
    retried: ' (first attempt timed out; library retried)',
  };
  const deliveryRows = (r: NetRow): [string, string][] => {
    const t = r.timing;
    if (!t) return [];
    return [
      ['viewer', r.path],
      ['endpoint', t.endpoint],
      ['distance', `${t.distanceKm.toLocaleString()} km`],
      ['connection', t.newConnection ? 'new (DNS + TCP + TLS before the request)' : 'reused (keep-alive)'],
      ['latency', `${t.latencyMs} ms`],
      ['attempts', String(t.attempts)],
      ['status', `${t.status}${STATUS_NOTE[t.status] ?? ''}`],
    ];
  };

  /** Full text of the current selection: the raw view and the Copy button. */
  function rawText(sel: Selection): string {
    if (sel.kind === 'net') {
      const { r } = sel;
      const rows = deliveryRows(r).map(([k, v]) => `${k.padEnd(20)} ${v}`);
      const sim = rows.length ? ['// delivery (simulated)', ...rows].join('\n') : '';
      return `// ${r.dest.vendor} · ${r.e.event} (#${r.e.seq})\n// ${r.m.call}${r.m.note ? `\n// ${r.m.note}` : ''}\n\n${sim}\n\n${describeRequest(r.req)}`;
    }
    const { e } = sel;
    const meta = description(e);
    if (tab === 'canonical' || tab === 'network') return `// ${e.event} (canonical)\n// ${meta}\n${JSON.stringify(e, null, 2)}`;
    const d = dest(tab);
    const m = mapFor(d, e);
    if (!m) return `// ${e.event} → ${d.vendor}\n// ${meta}\n// This vendor has no equivalent call for this event.`;
    const parts = [`// ${e.event} → ${d.vendor}`, `// ${meta}`];
    if (m.note) parts.push(`// ${m.note}`);
    if (m.blocked) parts.push(`// ⊘ ${m.blocked}`);
    parts.push('', m.call, '', '// payload', JSON.stringify(m.payload, null, 2));
    if (m.request) parts.push('', '// request', describeRequest(m.request));
    return parts.join('\n');
  }

  /* Nested objects become dotted names, so every value is one readable row. */
  const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
  function flatten(v: unknown, path = ''): [string, string][] {
    if (!isObj(v)) return v === undefined ? [] : [[path, v === null ? 'null' : String(v)]];
    if (Array.isArray(v) && v.every((x) => !isObj(x))) return [[path, v.join(', ') || '(empty)']];
    return Object.entries(v).flatMap(([k, x]) => flatten(x, path ? `${path}.${k}` : k));
  }
  function kvList(rows: [string, string][]) {
    const dl = el('dl', 'mpt__kv');
    for (const [k, v] of rows) dl.append(el('dt', '', k), el('dd', '', v === '' ? '(empty)' : v));
    return dl;
  }

  /** Sections the viewer opened or closed stay that way from event to event. */
  const openState = new Map<string, boolean>();
  function fieldGroup(key: string, title: string, rows: [string, string][], open: boolean) {
    const d = el('details', 'mpt__fields');
    d.open = openState.get(key) ?? open;
    const s = el('summary', '', title);
    s.append(el('span', '', `${rows.length} ${rows.length === 1 ? 'field' : 'fields'}`));
    s.onclick = () => openState.set(key, !d.open);
    d.append(s, kvList(rows));
    return d;
  }
  /** Top-level values first, then one group per nested object. The first group opens if it is short. */
  function fieldGroups(prefix: string, data: unknown): HTMLElement[] {
    const entries = isObj(data) ? Object.entries(data) : [];
    const flat = entries.filter(([, v]) => !isObj(v)).flatMap(([k, v]) => flatten(v, k));
    const groups = entries.filter(([, v]) => isObj(v)).map(([k, v]) => [k, flatten(v)] as const).filter(([, rows]) => rows.length);
    const out: HTMLElement[] = [];
    if (flat.length) out.push(kvList(flat));
    groups.forEach(([k, rows], i) => out.push(fieldGroup(`${prefix}.${k}`, k, rows, i === 0 && rows.length <= 16)));
    return out;
  }
  function requestGroup(key: string, req: Req, open: boolean) {
    const u = new URL(req.url);
    const rows: [string, string][] = [['method', req.method], ['endpoint', `${u.origin}${u.pathname}`], ...([...u.searchParams] as [string, string][]), ...flatten(req.body)];
    return fieldGroup(key, 'HTTP request', rows, open);
  }

  function titleBlock(e: CanonicalEvent) {
    const box = el('div', 'mpt__detail-title');
    const meta = el('div', 'mpt__detail-meta');
    const cat = el('span', 'mpt__cat', e.category);
    cat.dataset.cat = e.category;
    meta.append(cat, el('span', '', `#${e.seq}`), el('span', '', clock(e, true)));
    box.append(el('h3', '', e.event), meta, el('p', '', description(e)));
    return box;
  }

  function compareBlock(e: CanonicalEvent, current: string) {
    const box = el('div');
    box.append(el('h3', '', 'What each vendor gets'));
    const ul = el('ul', 'mpt__compare');
    for (const d of DESTINATIONS) {
      const m = mapFor(d, e);
      const o = outcome(d, m);
      const b = el('button');
      b.type = 'button';
      b.dataset.cmp = d.id;
      b.setAttribute('aria-pressed', String(d.id === current));
      b.append(el('span', '', d.label), el('span', m ? '' : 'is-none', m ? vendorEventName(d.id, m) : '—'), stateBadge(o.text, o.s));
      b.onclick = () => {
        selected = { kind: 'event', e };
        setTab(d.id);
        readable.querySelector<HTMLElement>(`[data-cmp="${d.id}"]`)?.focus({ preventScroll: true });
      };
      const li = el('li');
      li.append(b);
      ul.append(li);
    }
    box.append(ul);
    return box;
  }

  function payloadBlock(sel: Selection) {
    const box = el('div', 'mpt__payload');
    if (sel.kind === 'net') {
      const { r } = sel;
      box.append(el('h3', '', `${r.dest.vendor} request`), el('code', 'mpt__callcode', r.m.call));
      if (r.m.note) box.append(el('p', 'mpt__hint', r.m.note));
      const rows = deliveryRows(r);
      if (rows.length) box.append(fieldGroup('net.delivery', 'Delivery (simulated)', rows, true));
      box.append(requestGroup('net.request', r.req, true));
      return box;
    }
    const { e } = sel;
    if (tab === 'canonical' || tab === 'network') {
      const { params, content, ad, player: pl, qoe, context, ...envelope } = e;
      box.append(el('h3', '', 'Canonical event'));
      if (!Object.keys(params).length) box.append(el('p', 'mpt__hint', 'This event has no parameters of its own.'));
      box.append(...fieldGroups('canonical', { params, content, ad, player: pl, qoe, context, envelope }).filter((n) => n.matches('details')));
      return box;
    }
    const d = dest(tab);
    const m = mapFor(d, e);
    box.append(el('h3', '', `${d.vendor} payload`));
    if (!m) {
      box.append(el('p', '', `${d.vendor} has no equivalent call for this event.`));
      return box;
    }
    if (m.blocked) box.append(el('p', '', `${m.blocked}. This is what would have been sent.`));
    box.append(el('code', 'mpt__callcode', m.call));
    if (m.note) box.append(el('p', 'mpt__hint', m.note));
    box.append(...fieldGroups(tab, m.payload));
    if (m.request) box.append(requestGroup(`${tab}.request`, m.request, false));
    return box;
  }

  function latest(): Selection | null {
    if (tab === 'network') {
      const r = netRows.findLast((x) => visible(x.e));
      return r ? { kind: 'net', r } : null;
    }
    const e = player.bus.history.findLast(visible);
    return e ? { kind: 'event', e } : null;
  }

  function showDetail() {
    shown = selected ?? latest();
    followBtn.hidden = !selected;
    detailHeading.textContent = selected ? 'Selected event' : 'Latest event';
    if (!shown) {
      readable.replaceChildren(el('p', 'mpt__hint', 'Press play, or pick an event from the list.'));
      detail.textContent = 'Select an event or request to inspect it.';
      return;
    }
    const e = shown.kind === 'net' ? shown.r.e : shown.e;
    readable.replaceChildren(titleBlock(e), compareBlock(e, shown.kind === 'net' ? shown.r.dest.id : tab), payloadBlock(shown));
    detail.textContent = rawText(shown);
  }

  /* Reading or operating the detail holds it on that event until "Follow latest". */
  const holdDetail = () => {
    if (selected || !shown) return;
    selected = shown;
    followBtn.hidden = false;
    detailHeading.textContent = 'Selected event';
    const i = shown.kind === 'net' ? -1 : Array.from(list.children).findIndex((n) => (n as HTMLElement).dataset.seq === String((shown as { e: CanonicalEvent }).e.seq));
    if (i >= 0) list.children[i].classList.add('is-selected');
  };
  readable.addEventListener('pointerdown', holdDetail);
  readable.addEventListener('focusin', holdDetail);
  detail.addEventListener('pointerdown', holdDetail);
  detail.addEventListener('focusin', holdDetail);
  followBtn.onclick = () => {
    selected = null;
    rerender();
    detailHeading.closest('section')!.querySelector<HTMLElement>('[data-action="copy"]')!.focus({ preventScroll: true });
  };

  const paintCount = () => {
    $('#mpt-count').textContent = String(tab === 'network' ? netRows.length : player.bus.history.length);
  };

  function rerender() {
    const items: HTMLElement[] = [];
    if (tab === 'network') {
      for (const r of netRows) if (visible(r.e)) items.push(netRow(r));
    } else {
      for (const e of player.bus.history) if (visible(e)) items.push(eventRow(e));
    }
    // Interleave plan markers by sequence number.
    const out: HTMLElement[] = [];
    let mi = 0;
    for (const item of items) {
      while (mi < markers.length && markers[mi].afterSeq < Number(item.dataset.seq)) out.push(markerRow(markers[mi].text, markers[mi].cls)), mi++;
      out.push(item);
    }
    while (mi < markers.length) out.push(markerRow(markers[mi].text, markers[mi].cls)), mi++;
    if (!out.length) out.push(el('li', 'mpt__empty', player.bus.history.length ? 'No events match the filter.' : 'No events yet. Press play.'));
    list.replaceChildren(...out.slice(-MAX_ROWS).reverse());
    paintCount();
    showDetail();
  }

  // Libraries that queue offline hits (analytics.js) flush them when the connection returns.
  player.bus.on((e) => {
    if (e.event !== 'network_change' || e.params.change !== 'connection' || e.params.from !== 'offline') return;
    const now = Date.now();
    for (const r of netRows) {
      if (r.timing?.status !== 'queued') continue;
      r.timing.status = 'retried';
      r.timing.attempts += 1;
      r.timing.latencyMs = now - Date.parse(r.e.timestamp);
    }
    rerender();
  });

  /** Add rows at the top without moving what the viewer is reading further down. */
  function prepend(...rows: HTMLElement[]) {
    list.querySelector('.mpt__empty')?.remove();
    const before = list.scrollHeight;
    const reading = list.scrollTop > 4;
    for (const r of rows) list.prepend(r);
    while (list.children.length > MAX_ROWS) list.lastElementChild!.remove();
    if (reading && list.scrollTop > 0) list.scrollTop += list.scrollHeight - before;
  }

  let detailFrame = 0;
  player.bus.on((e) => {
    collectNet(e);
    paintCount();
    if (paused || !visible(e)) return;
    if (tab === 'network') prepend(...netRows.filter((x) => x.e === e).map(netRow));
    else prepend(eventRow(e));
    if (!selected && !detailFrame) {
      detailFrame = window.setTimeout(() => {
        detailFrame = 0;
        if (!selected && !paused) showDetail();
      }, 60);
    }
  });

  function addMarker(text: string, cls = '') {
    const m = { afterSeq: player.bus.history.at(-1)?.seq ?? 0, text, cls };
    markers.push(m);
    if (!paused) prepend(markerRow(text, cls));
  }

  /* Vendor tabs, with a menu standing in for them on phones */
  const tabs = $$<HTMLButtonElement>('.mpt__tabs [data-dest]');
  const destPick = $<HTMLSelectElement>('#mpt-dest');
  function setTab(id: string) {
    tab = id;
    for (const t of tabs) {
      const on = t.dataset.dest === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) $('#mpt-panel').setAttribute('aria-labelledby', t.id);
    }
    destPick.value = id;
    if (selected?.kind === 'net' && id !== 'network') selected = { kind: 'event', e: selected.r.e };
    if (selected?.kind === 'event' && id === 'network') {
      const e = selected.e;
      const r = netRows.find((x) => x.e === e);
      if (r) selected = { kind: 'net', r };
    }
    rerender();
  }
  tabs.forEach((t, i) => {
    t.onclick = () => setTab(t.dataset.dest!);
    t.onkeydown = (ev) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[ev.key];
      if (to === undefined) return;
      ev.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      setTab(next.dataset.dest!);
      next.focus();
    };
  });
  destPick.onchange = () => setTab(destPick.value);

  $<HTMLInputElement>('#mpt-search').oninput = (e) => {
    query = (e.target as HTMLInputElement).value.trim().toLowerCase();
    applyFilter();
  };
  $('[data-action="pause-log"]').onclick = (e) => {
    paused = !paused;
    (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(paused));
    if (!paused) rerender();
  };
  $('[data-action="clear-log"]').onclick = () => {
    player.bus.history.length = 0;
    netRows.length = 0;
    markers.length = 0;
    selected = null;
    rerender();
  };
  $('[data-action="export"]').onclick = () => {
    const out = player.bus.history.map((e) => ({
      canonical: e,
      destinations: Object.fromEntries(DESTINATIONS.map((d) => [d.id, mapFor(d, e)])),
    }));
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), plans: markers, events: out }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mock-player-session-${new Date().toISOString().slice(0, 19).replace(/:/g, '')}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $('[data-action="copy"]').onclick = async () => {
    try {
      await navigator.clipboard.writeText(detail.textContent ?? '');
      player.toast('Copied');
    } catch {
      player.toast('Clipboard needs HTTPS');
    }
  };

  /* ---------------- QoE readout ---------------- */
  const qoe = $('#mpt-qoe');
  const snap = () => ({ ...player.snapshot(), sessionId: player.bus.sessionId });
  const fields: [string, (s: ReturnType<typeof snap>) => string][] = [
    ['State', (s) => s.player.state],
    ['Rendition', (s) => `${s.qoe.resolution} (${s.qoe.rendition})`],
    ['Bitrate', (s) => `${(s.qoe.bitrateKbps / 1000).toFixed(2)} Mbps`],
    ['Bandwidth', (s) => `${(s.qoe.bandwidthKbps / 1000).toFixed(2)} Mbps`],
    ['Buffer', (s) => `${s.qoe.bufferSeconds.toFixed(1)} s`],
    ['ABR', (s) => s.qoe.abr],
    ['Startup', (s) => (s.qoe.startupMs === null ? '–' : `${s.qoe.startupMs} ms`)],
    ['Rebuffers', (s) => `${s.qoe.rebufferCount} · ${(s.qoe.rebufferMs / 1000).toFixed(1)} s`],
    ['Dropped frames', (s) => String(s.qoe.droppedFrames)],
    ['Time played', (s) => `${s.qoe.timePlayedSeconds.toFixed(0)} s`],
    ['Position', (s) => (s.content ? `${s.content.position.toFixed(1)} s · ${s.content.percent}%` : '–')],
    ['Device', (s) => `${s.player.formFactor} · ${s.player.orientation}`],
    ['RTT', (s) => `${s.qoe.rttMs} ms`],
    ['CDN', (s) => s.qoe.cdnServer.replace('pop_', '').replace(/_/g, ' ')],
  ];
  qoe.innerHTML = fields.map(([k]) => `<dt>${k}</dt><dd data-k="${k}">–</dd>`).join('');
  window.setInterval(() => {
    const s = snap();
    for (const [k, fn] of fields) qoe.querySelector(`[data-k="${k}"]`)!.textContent = fn(s);
    renderSummaries();
  }, 500);

  /* ---------------- setup: current value next to each closed section ---------------- */
  const AD_LABELS: [keyof AdSchedule, string][] = [
    ['preroll', 'pre-roll'],
    ['midroll', 'mid-roll'],
    ['postroll', 'post-roll'],
  ];
  const summaries: Record<string, () => string> = {
    video: () => player.item?.title ?? '',
    device: () => ({ desktop: 'Desktop', mobile: 'Mobile', tablet: 'Tablet', ctv: 'TV', embed: 'Embed' })[player.formFactor],
    ads: () => {
      const on = AD_LABELS.filter(([k]) => player.schedule[k]).map(([, l]) => l);
      return on.length ? `${on.join(', ')} · ${player.schedule.podSize} per break` : 'no ad breaks';
    },
    flags: () => {
      const boxes = $$<HTMLInputElement>('[data-flag]').filter((c) => !c.closest('.mpt__sec')!.querySelector('[data-ad]'));
      return `${boxes.filter((c) => c.checked).length} of ${boxes.length} on`;
    },
    identity: () => {
      const u = identity.user();
      const c = u.consent;
      const consent = !c.decided ? 'consent not decided' : c.analytics && c.advertising && c.personalization ? 'full consent' : c.analytics || c.advertising || c.personalization ? 'partial consent' : 'consent refused';
      return `${u.loggedIn ? 'signed in' : 'anonymous'} · ${consent}`;
    },
    network: () => `${player.net.path.connection.label} · ${player.net.path.rttMs} ms`,
    qoe: () => {
      const q = player.snapshot().qoe;
      return `${q.resolution} · ${(q.bitrateKbps / 1000).toFixed(1)} Mbps`;
    },
  };
  function renderSummaries() {
    for (const [k, fn] of Object.entries(summaries)) {
      const el = $(`[data-sum="${k}"]`);
      const text = fn();
      if (el.textContent !== text) el.textContent = text;
    }
  }

  /* ---------------- bring your own GTM container ---------------- */
  const gtmInput = $<HTMLInputElement>('#mpt-gtm');
  $('[data-action="load-gtm"]').onclick = () => {
    const id = gtmInput.value.trim().toUpperCase();
    if (!/^GTM-[A-Z0-9]{4,10}$/.test(id)) return player.toast('Enter a container ID like GTM-ABC1234');
    if (document.querySelector(`script[data-gtm="${id}"]`)) return player.toast(`${id} already loaded`);
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
    s.dataset.gtm = id;
    document.head.append(s);
    $('[data-sum="gtm"]').textContent = id;
    $('#mpt-gtm-status').textContent = `${id} loaded. Player events arrive as custom events named mockplayer.<event>.`;
  };

  /* ---------------- play plans ---------------- */
  const planSel = $<HTMLSelectElement>('#mpt-plan');
  const planDesc = $('#mpt-plan-desc');
  const planRun = $<HTMLButtonElement>('[data-action="plan-run"]');
  const planStops = $$<HTMLButtonElement>('[data-action="plan-stop"]');
  const planProgress = $('#mpt-plan-progress');
  const narration = $('#mpt-narration');
  planSel.innerHTML = PLANS.map((p) => `<option value="${p.id}">${p.title}</option>`).join('');
  const showPlanDesc = () => {
    const p = PLANS.find((x) => x.id === planSel.value);
    planDesc.textContent = p ? `${p.steps.length} steps. ${p.summary}` : '';
  };
  planSel.onchange = showPlanDesc;
  showPlanDesc();

  const runner = new PlanRunner((shouldStop) => {
    const sleep = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        const t0 = performance.now();
        const iv = window.setInterval(() => {
          if (shouldStop()) {
            window.clearInterval(iv);
            reject(new Error('stopped'));
          } else if (performance.now() - t0 >= ms) {
            window.clearInterval(iv);
            resolve();
          }
        }, 100);
      });
    let cursor = player.bus.history.at(-1)?.seq ?? 0;
    let prevStepStart = cursor;
    const waitEvent = (name: string, timeoutMs = 20000) =>
      new Promise<CanonicalEvent | null>((resolve, reject) => {
        const seen = player.bus.history.find((e) => e.seq > cursor && e.event === name);
        if (seen) {
          cursor = seen.seq;
          resolve(seen);
          return;
        }
        let off: () => void = () => {};
        const t0 = performance.now();
        const iv = window.setInterval(() => {
          if (shouldStop()) {
            off();
            window.clearInterval(iv);
            reject(new Error('stopped'));
          } else if (performance.now() - t0 > timeoutMs) {
            off();
            window.clearInterval(iv);
            addMarker(`⚠ waited ${Math.round(timeoutMs / 1000)} s for ${name}; it did not fire`, 'is-warn');
            resolve(null);
          }
        }, 150);
        off = player.bus.on((e) => {
          if (e.event === name) {
            off();
            window.clearInterval(iv);
            cursor = e.seq;
            resolve(e);
          }
        }) as () => void;
      });
    const click = async (target: string, timeoutMs = 8000, optional = false) => {
      const sel = /^[.#[]/.test(target) ? target : `[data-f="${target}"]`;
      const t0 = performance.now();
      while (performance.now() - t0 < timeoutMs) {
        if (shouldStop()) throw new Error('stopped');
        const el = document.querySelector<HTMLElement>(sel);
        if (el && el.offsetParent !== null && !el.hasAttribute('disabled')) {
          el.click();
          return true;
        }
        await sleep(150);
      }
      if (!optional) throw new Error(`could not click ${target} within ${timeoutMs / 1000} s`);
      return false;
    };
    const reached = (name: string, timeoutMs = 20000) => {
      const h = player.bus.history;
      for (let i = h.length - 1; i >= 0; i--) {
        if (h[i].event === name) return Promise.resolve(h[i]);
        if (h[i].event === 'session_start') break;
      }
      return waitEvent(name, timeoutMs);
    };
    const ctx: PlanCtx = {
      player,
      features,
      identity,
      setFormFactor,
      click,
      waitEvent,
      reached,
      beginStep: () => {
        cursor = Math.max(cursor, prevStepStart);
        prevStepStart = player.bus.history.at(-1)?.seq ?? 0;
      },
      wait: sleep,
      playTo: async (seconds, timeoutMs = 60000) => {
        const t0 = performance.now();
        while (player.position < seconds && performance.now() - t0 < timeoutMs) {
          if (player.state === 'paused' && !player.inAd) player.play();
          await sleep(250);
        }
      },
      clearAds: async ({ skip = false } = {}) => {
        const t0 = performance.now();
        await sleep(400);
        while (performance.now() - t0 < 120000) {
          if (!player.inAd) {
            await sleep(700);
            if (!player.inAd) return;
          }
          if (skip && document.querySelector('.mp__adskip:not([hidden])')) {
            await click('.mp__adskip', 7000, true);
          } else {
            await sleep(1200);
            player.adFastForward(1.2);
            await waitEvent('ad_complete', 8000);
          }
          await sleep(300);
        }
      },
      flags: (f) => {
        for (const [k, v] of Object.entries(f)) features.setFlag(k as keyof FeatureFlags, v as never);
        syncToggles();
      },
      schedule: (s) => {
        Object.assign(player.schedule, s);
        syncToggles();
      },
    };
    return ctx;
  });

  runner.on((u) => {
    const total = u.plan.steps.length;
    if (u.status === 'step' && u.step) {
      narration.hidden = false;
      narration.querySelector('span')!.textContent = `${u.plan.title} · step ${u.index + 1} of ${total}`;
      narration.querySelector('strong')!.textContent = u.step.say;
      addMarker(`▶ ${u.plan.title} · ${u.index + 1}/${total} · ${u.step.say}`);
      planProgress.hidden = false;
      planProgress.textContent = `Running step ${u.index + 1} of ${total}: ${u.step.say}`;
    } else {
      const text = u.status === 'done' ? `✓ ${u.plan.title} complete` : u.status === 'stopped' ? `■ ${u.plan.title} stopped` : `✕ ${u.plan.title} failed: ${u.message}`;
      addMarker(text, `is-${u.status}`);
      narration.querySelector('span')!.textContent = 'Play plan';
      narration.querySelector('strong')!.textContent = text;
      window.setTimeout(() => {
        if (!runner.running) narration.hidden = true;
      }, 4000);
      planProgress.textContent = text;
      planRun.disabled = false;
      planStops.forEach((b) => (b.disabled = true));
      planSel.disabled = false;
      syncToggles();
    }
  });
  planRun.onclick = () => {
    const plan = PLANS.find((p) => p.id === planSel.value);
    if (!plan) return;
    planRun.disabled = true;
    planStops.forEach((b) => (b.disabled = false));
    planSel.disabled = true;
    // Stacked layout: bring the player and its events into view.
    if (window.matchMedia('(max-width: 899px)').matches) $('#mpt-app').scrollIntoView({ block: 'start', behavior: 'instant' });
    runner.run(plan);
  };
  planStops.forEach((b) => (b.onclick = () => runner.stop()));

  /* ---------------- window API ---------------- */
  window.mockPlayer = {
    play: () => player.play(),
    pause: () => player.pause('api'),
    seek: (t: number) => player.seek(t, 'api'),
    load: (idOrIndex: number | string, autoplay = true) => player.load(idOrIndex, { autoplay, reason: 'api' }),
    setQuality: (q: string) => player.setQuality(q),
    setNetwork: (id: string) => player.setNetwork(id),
    setLocation: (id: string) => player.setLocation(id),
    setRouting: (mode: string) => player.setRouting(mode),
    get path() {
      return player.net.path;
    },
    locations: LOCATIONS.map((l) => l.id),
    routes: ['auto', 'origin', ...POPS.map((p) => p.id)],
    setFormFactor: (ff: FormFactor) => setFormFactor(ff),
    rotate: () => player.rotate(),
    injectError: (k: ErrorKind) => player.injectError(k),
    setFlag: (k: keyof FeatureFlags, v: boolean) => (features.setFlag(k, v), syncToggles()),
    setSchedule: (s: Partial<AdSchedule>) => (Object.assign(player.schedule, s), syncToggles()),
    setConsent: (c: { analytics: boolean; advertising: boolean; personalization: boolean }) => features.setConsent(c, 'api'),
    signIn: () => features.signIn('api'),
    signOut: () => features.signOut(),
    runPlan: (id: string) => {
      const plan = PLANS.find((p) => p.id === id);
      if (plan) {
        planSel.value = id;
        showPlanDesc();
        planRun.click();
      }
      return !!plan;
    },
    stopPlan: () => runner.stop(),
    get planRunning() {
      return runner.running?.id ?? null;
    },
    on: (fn: (e: CanonicalEvent) => void) => player.bus.on(fn),
    get events() {
      return player.bus.history;
    },
    get requests() {
      return netRows.map((r) => ({ vendor: r.dest.id, event: r.e.event, seq: r.e.seq, ...r.req }));
    },
    get state() {
      return player.state;
    },
    get identity() {
      return identity.context();
    },
    destinations: DESTINATIONS.map((d) => d.id),
    plans: PLANS.map((p) => p.id),
    map: (destination: string, e: CanonicalEvent) => DESTINATIONS.find((d) => d.id === destination)?.map(e) ?? null,
    catalog: player.content.map((c) => ({ id: c.slug, title: c.title, kind: c.kind })),
    networks: CONNECTIONS.map((n) => n.id),
  };

  /* ---------------- start ---------------- */
  setFormFactor('desktop');
  syncToggles();
  renderIdentity();
  player.emit('page_view', { trigger: 'load', newVisitor: identity.isNewVisitor });
  // Shared links: ?v=<slug>&t=<seconds>
  const params = new URLSearchParams(location.search);
  const v = params.get('v');
  const t = Number(params.get('t') || 0);
  const start = v && player.content.some((c) => c.slug === v) ? v : 0;
  player.load(start, { autoplay: false, reason: v ? 'shared_link' : 'initial' });
  if (v && t > 0) {
    const off = player.bus.on((e) => {
      if (e.event === 'playback_started') {
        off();
        player.seek(t, 'shared_link');
      }
    });
  }
  rerender();
  renderSummaries();
}
