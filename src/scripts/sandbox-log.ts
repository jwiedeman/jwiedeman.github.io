// Shared event log and section nav for the analytics sandbox pages.
// Markup contract and a full example: top of src/styles/analytics-sandbox.css.

export interface LogBlock {
  /** Short heading above the code, e.g. "Call" or "Request". */
  label: string;
  /** A string is printed as is. Anything else is printed as indented JSON. */
  code: unknown;
}

export interface LogEntry {
  /** Event name, the first thing read. */
  name: string;
  /** What caused it, in the words on the page: "Start free trial", "Page load". */
  source?: string;
  /** Command or hit type, e.g. "trackCustom". */
  kind?: string;
  /** What was sent. The first block should be the one worth reading. */
  blocks: LogBlock[];
  /** The .sbx-row that fired it. It gets the same green mark as the newest log entry. */
  row?: Element | null;
}

export interface SandboxLog {
  /** Adds an entry at the top, opens it, and returns the time shown (HH:MM:SS). */
  add(entry: LogEntry): string;
  clear(): void;
}

export const formatJson = (value: unknown) => (typeof value === 'string' ? value : JSON.stringify(value, null, 2));
export const timeNow = () => new Date().toLocaleTimeString('en-GB');

/** Writes the line under a control. Pass sent = true once something has fired. */
export function setStatus(target: string | Element | null | undefined, text: string, sent = true) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('is-sent', sent);
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

/** Builds the log inside <aside data-sbx-log>. Safe to call when the element is missing. */
export function createSandboxLog({ limit = 30 } = {}): SandboxLog {
  const root = document.querySelector<HTMLElement>('[data-sbx-log]');
  if (!root) return { add: () => timeNow(), clear: () => {} };

  const note = root.querySelector('.sbx-log__note');

  const bar = make('div', 'sbx-log__bar');
  const heading = make('h2', 'sbx-log__title', 'Event log ');
  const toggle = make('button', 'sbx-log__toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'sbx-log-body');
  toggle.append(make('span', 'sbx-log__toggle-label', 'Event log '));
  const last = make('span', 'sbx-log__last', 'No events yet');
  const icon = make('span', 'sbx-log__icon');
  icon.setAttribute('aria-hidden', 'true');
  toggle.append(last, icon);
  const counts = [heading, toggle.firstElementChild!].map((parent) => {
    const count = make('span', 'sbx-log__count', '0');
    parent.append(count);
    return count;
  });
  const latest = make('button', 'sbx-log__button', 'Latest');
  const clearButton = make('button', 'sbx-log__button', 'Clear');
  latest.type = clearButton.type = 'button';
  latest.setAttribute('aria-label', 'Jump to latest event');
  clearButton.setAttribute('aria-label', 'Clear event log');
  latest.hidden = true;
  clearButton.disabled = true;
  bar.append(heading, toggle, latest, clearButton);

  const body = make('div', 'sbx-log__body');
  body.id = 'sbx-log-body';
  body.tabIndex = -1;
  const empty = make('p', 'sbx-log__empty', 'No events yet. Use any control to send one.');
  const list = make('ol', 'sbx-log__list');
  if (note) body.append(note);
  body.append(empty, list);

  // Announces the event name only. Reading a whole payload aloud would be useless.
  const live = make('p', 'sr-only');
  live.setAttribute('role', 'status');
  root.replaceChildren(bar, body, live);

  let total = 0;
  let newest: HTMLDetailsElement | null = null;

  const setCount = () => counts.forEach((c) => (c.textContent = String(total)));
  const setOpen = (open: boolean) => {
    root.classList.toggle('is-open', open);
    root.classList.remove('has-new');
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(!root.classList.contains('is-open')));
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  body.addEventListener('scroll', () => (latest.hidden = body.scrollTop < 80), { passive: true });
  latest.addEventListener('click', () => {
    body.scrollTop = 0;
    body.focus({ preventScroll: true });
  });

  const clear = () => {
    list.replaceChildren();
    newest = null;
    total = 0;
    setCount();
    last.textContent = 'No events yet';
    empty.hidden = false;
    clearButton.disabled = true;
    root.classList.remove('has-new');
    document.querySelectorAll('.sbx-row.is-latest').forEach((r) => r.classList.remove('is-latest'));
    live.textContent = 'Event log cleared';
  };
  clearButton.addEventListener('click', () => {
    clear();
    body.focus({ preventScroll: true });
  });

  const add = ({ name, source, kind, blocks, row }: LogEntry) => {
    const time = timeNow();
    const item = make('li', 'sbx-entry');
    const details = make('details');
    const summary = make('summary');
    summary.append(make('span', 'sbx-entry__name', name), make('time', 'sbx-entry__time', time));
    const from = [source, kind].filter(Boolean).join(' / ');
    if (from) summary.append(make('span', 'sbx-entry__from', from));
    details.append(summary);
    for (const block of blocks) {
      details.append(make('p', 'sbx-entry__label', block.label), make('pre', 'sbx-code', formatJson(block.code)));
    }
    item.append(details);

    // Only the newest entry stays open, so the list below it reads as one line each.
    if (newest) newest.open = false;
    details.open = true;
    newest = details;
    list.prepend(item);
    while (list.children.length > limit) list.lastElementChild!.remove();

    total += 1;
    setCount();
    last.textContent = name;
    live.textContent = `${name} logged`;
    empty.hidden = true;
    clearButton.disabled = false;
    body.scrollTop = 0;
    document.querySelectorAll('.sbx-row.is-latest').forEach((r) => r.classList.remove('is-latest'));
    row?.classList.add('is-latest');

    if (!root.classList.contains('is-open')) root.classList.add('has-new');
    root.classList.remove('is-flash');
    void root.offsetWidth; // restart the flash when events arrive back to back
    root.classList.add('is-flash');
    return time;
  };

  return { add, clear };
}

/** Marks the current section in <nav data-sbx-nav>. */
export function initSectionNav() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-sbx-nav] a[href^="#"]')];
  const targets = links
    .map((link) => ({ link, el: document.getElementById(link.hash.slice(1)) }))
    .filter((t): t is { link: HTMLAnchorElement; el: HTMLElement } => t.el !== null);
  if (!targets.length) return;
  let queued = false;
  const update = () => {
    queued = false;
    const line = window.innerHeight * 0.35;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const passed = targets.filter((t) => t.el.getBoundingClientRect().top <= line);
    const current = atEnd && window.scrollY > 0 ? targets[targets.length - 1] : passed[passed.length - 1];
    for (const t of targets) {
      if (t === current) t.link.setAttribute('aria-current', 'true');
      else t.link.removeAttribute('aria-current');
    }
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}
