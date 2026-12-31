/**
 * Finding things on the GA4 spec page: search and filters over the component
 * list, and deep links that open the component or section they point to.
 */
import { SPEC, CATEGORIES } from '../../data/ga4-spec';

/** How many event names a closed row shows; the page renders the same number. */
const ROW_LIMIT = 3;

export function initBrowse() {
  const form = document.querySelector<HTMLFormElement>('[data-find]');
  if (!form) return;
  const q = form.querySelector<HTMLInputElement>('[data-find-q]')!;
  const group = form.querySelector<HTMLSelectElement>('[data-find-group]')!;
  const platform = form.querySelector<HTMLSelectElement>('[data-find-platform]')!;
  const typeButtons = [...form.querySelectorAll<HTMLButtonElement>('[data-find-type]')];
  const keyButton = form.querySelector<HTMLButtonElement>('[data-find-key]')!;
  const count = form.querySelector<HTMLElement>('[data-find-count]')!;
  const clearButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-find-clear]')];
  const allButton = form.querySelector<HTMLButtonElement>('[data-find-all]')!;
  const empty = document.querySelector<HTMLElement>('[data-find-empty]')!;
  const groups = [...document.querySelectorAll<HTMLElement>('[data-group]')];

  const titles = new Map<string, string>(CATEGORIES.map((c) => [c.id, c.title]));
  const items = SPEC.map((entry) => ({
    entry,
    el: document.getElementById(entry.id) as HTMLDetailsElement,
    text: [
      entry.id,
      entry.component,
      entry.summary,
      titles.get(entry.category),
      ...entry.events.flatMap((ev) => [ev.name, ev.name.replaceAll('_', ' '), ev.when, ...Object.keys(ev.params)]),
      ...(entry.notes ?? []),
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const pressed = (b: HTMLButtonElement) => b.getAttribute('aria-pressed') === 'true';
  const shown = () => items.filter((i) => !i.el.hidden);

  function syncAllButton() {
    const list = shown();
    allButton.hidden = list.length === 0;
    allButton.textContent = list.length > 0 && list.every((i) => i.el.open) ? 'Close all' : 'Open all';
  }

  function apply() {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const types = typeButtons.filter(pressed).map((b) => b.dataset.findType!);
    const key = pressed(keyButton);
    const filtered = words.length > 0 || types.length > 0 || key || group.value !== '' || platform.value !== '';

    for (const { entry, el, text } of items) {
      const evOk = (ev: (typeof entry.events)[number]) => (!types.length || types.includes(ev.type)) && (!key || !!ev.key);
      el.hidden = !(
        words.every((w) => text.includes(w)) &&
        (!group.value || entry.category === group.value) &&
        (!platform.value || (entry.platforms as string[]).includes(platform.value)) &&
        entry.events.some(evOk)
      );

      // Show the events that matched first, so the row says why it is in the list.
      const hits = new Set<string>();
      if (types.length || key || words.length)
        for (const ev of entry.events) {
          const evText = `${ev.name} ${ev.name.replaceAll('_', ' ')} ${Object.keys(ev.params).join(' ')}`;
          if (evOk(ev) && (!words.length || words.some((w) => evText.includes(w)))) hits.add(ev.name);
        }
      const names = [...el.querySelectorAll<HTMLElement>('[data-row-ev]')];
      const keep = new Set([...names.filter((n) => hits.has(n.dataset.rowEv!)), ...names.filter((n) => !hits.has(n.dataset.rowEv!))].slice(0, ROW_LIMIT));
      names.forEach((n) => (n.hidden = !keep.has(n)));
      const more = el.querySelector<HTMLElement>('[data-row-more]')!;
      more.hidden = names.length <= ROW_LIMIT;
      more.textContent = `+${names.length - keep.size} more`;
    }

    groups.forEach((g) => (g.hidden = !g.querySelector('[data-entry]:not([hidden])')));
    const n = shown().length;
    count.textContent = filtered ? `${n} of ${items.length} components` : `${items.length} components`;
    empty.hidden = n > 0;
    form!.querySelector<HTMLElement>('[data-find-clear]')!.hidden = !filtered;
    syncAllButton();
  }

  function clear() {
    q.value = '';
    group.value = '';
    platform.value = '';
    [...typeButtons, keyButton].forEach((b) => b.setAttribute('aria-pressed', 'false'));
    apply();
  }

  form.addEventListener('submit', (e) => e.preventDefault());
  q.addEventListener('input', apply);
  group.addEventListener('change', apply);
  platform.addEventListener('change', apply);
  [...typeButtons, keyButton].forEach((b) =>
    b.addEventListener('click', () => {
      b.setAttribute('aria-pressed', String(!pressed(b)));
      apply();
    }),
  );
  clearButtons.forEach((b) =>
    b.addEventListener('click', () => {
      clear();
      q.focus();
    }),
  );
  allButton.addEventListener('click', () => {
    const list = shown();
    const open = !list.every((i) => i.el.open);
    list.forEach((i) => (i.el.open = open));
    syncAllButton();
  });
  items.forEach((i) => i.el.addEventListener('toggle', syncAllButton));

  /* ---------------------------------------------------------------- deep links */
  function reveal(hash: string, focus = false) {
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      /* use the raw text */
    }
    const target = id ? document.getElementById(id) : null;
    if (!target?.closest('.ga4spec')) return;
    if (target.closest('[hidden]') || target.querySelector(':scope > [data-entry][hidden]')) clear();
    for (let el: Element | null = target; el; el = el.parentElement) if (el instanceof HTMLDetailsElement) el.open = true;
    target.scrollIntoView();
    if (focus) target.querySelector<HTMLElement>(':scope > summary')?.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', () => reveal(location.hash, true));
  // The same link twice does not fire hashchange.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('.ga4spec a[href^="#"]');
    if (a && !e.defaultPrevented && a.hash.length > 1 && a.hash === location.hash) {
      e.preventDefault();
      reveal(a.hash, true);
    }
  });

  // Very wide screens give the reference its own column, so start it with something to read.
  if (window.matchMedia('(min-width: 2200px)').matches)
    ['rules', 'avoid'].forEach((id) => ((document.getElementById(id) as HTMLDetailsElement).open = true));

  // The browser may restore form values on reload.
  apply();
  if (location.hash) {
    reveal(location.hash);
    if (document.readyState !== 'complete') window.addEventListener('load', () => reveal(location.hash), { once: true });
  }
}
