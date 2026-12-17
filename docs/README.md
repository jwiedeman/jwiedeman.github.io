# Writing the docs

Goal: for every platform, better documentation than the platform's own. As thorough as possible, in as few words as possible, for people and for AI readers.

## Where a fact goes

Every fact has one home. Ask in this order:

1. **Is it true of one platform wherever it is used?** It goes in that platform: `docs/<platform>/<shelf>/<page>.md`.
2. **Is it only true when two platforms meet?** It goes in a pair page under the builder: `docs/<builder>/with/<tool>.md`. Write a pair page only when it can say something that neither platform's own pages can say: a native integration and its gaps, a sandbox that blocks a method, events that arrive twice, a field that comes through wrong. "Paste the snippet in the head" is not a pair page. Title it `<Tool> on <Builder>`. Code belongs there only if it is needed because the two meet.
3. **Is it an idea many platforms share?** It goes in `docs/concepts/<area>/<page>.md`.

Never restate a fact that has a home elsewhere. Link to it.

How to paste any script into a builder lives on one page per builder, `setup/add-scripts`. Each tool's `setup/install` page has a picker that shows those steps, so tool install pages never list builders and builder pages never repeat a tool's snippet.

## Shelves

| Folder | Answers |
|---|---|
| `index.md` | What it is, who it is for, how it works, when not to use it |
| `setup/` | Getting it installed and configured |
| `use/` | Doing the day-to-day work with it |
| `admin/` | Users, roles, billing, account structure |
| `with/` | Pair pages (builders only) |
| `troubleshoot/` | Symptom, cause, fix |
| `reference/` | Complete lists: events, parameters, limits, APIs |
| `history/` | Origins, owners, renames, versions, shutdown |

Pages sit directly on a shelf, never deeper. No other folders. Indexes, sidebars and the lists of pairs are generated; do not write link lists by hand.

Use these page names when the topic applies, so every platform reads the same way: `setup/plan`, `setup/install`, `setup/add-scripts`, `setup/data-layer`, `setup/track-events`, `setup/cross-domain`, `setup/server-side`, `setup/consent`, `use/themes`, `use/apps`, `admin/plans`, `admin/roles`, `admin/add-users`, `admin/remove-users`, `admin/data-retention`, `admin/delete-data`, `troubleshoot/common-problems`, `troubleshoot/events-not-firing`, `troubleshoot/debugging`, `troubleshoot/why-numbers-differ`, `reference/events`, `reference/limits`, `history/timeline`.

## Dead products and old versions

A product that was replaced is its own book with `status: dead` (or `sunset` while it is being wound down), `ended`, and `successor`. `urchin` -> `universal-analytics` -> `google-analytics` is the model. Write about a dead product in the past tense, and cover what it did, how it was implemented, why people used it, what happened to it and where its users went. Archived vendor pages count as primary sources. Name its install page `setup/tracking-code`, not `setup/install`, which would show the builder picker for a tag nobody should add. If old code can still be found on live sites, add `troubleshoot/remove-old-code`. Small version differences inside a living product go in `applies_to`.

## `_book.yaml`

```yaml
name: Google Analytics 4
category: analytics        # ids in src/lib/docs.mjs
status: active             # active | sunset | dead
owner: Google
launched: 2020
successor: some-book       # only if replaced
aliases: [GA4]
summary: One plain sentence.
facts:
  add_user_path:
    value: Admin → Account access management → +
    source: https://support.google.com/...
    checked: 2026-12-16
```

Facts are for things that change and are mentioned in more than one place: menu paths, limits, prices, retention periods, role names. Only add a fact you have confirmed at its source. Leave out `owner`, `launched` and similar fields rather than guess.

## Page format

```markdown
---
title: Add a user
summary: One sentence that answers the question or says exactly what the page covers.
status: reviewed           # imported = carried over, not yet rechecked
checked: 2026-12-16        # reviewed pages only
sources:
  - https://support.google.com/...
order: 2                   # optional position on the shelf
---
```

- Link by id: `[roles](doc:google-analytics/admin/roles)`. Print a fact: `[[fact:google-analytics#add_user_path]]`. A link or fact that does not exist fails the build.
- The title is short and does not repeat the platform name (index and pair pages are the exceptions).
- `status: reviewed` means the claims were compared with current primary sources, and those are listed. Where the vendor documents nothing, a reputable third party or a test of our own will do, if the page says so. Never mark a page reviewed on the strength of memory.

## Links you do not write

The site adds these by itself, so leave them out of the text:

- The first mention of a platform name or alias on a page links to that platform. Set `autolink: false` in `_book.yaml` when the name is also an ordinary word (Segment, Ghost).
- The first mention of a key idea links to its concept page, if that page lists the phrase under `terms:`.
- Previous and next page, "Mentioned in", and the same page on other platforms.

Write a `doc:` link when you mean a particular page or section, above all to another page in the same book. Say where it goes: "[remove the old tags](...)", never "click here" or "see here".

## Concept pages

Each needs a `group` from its area's `_book.yaml` (`groups` sets the order), a short noun title ("Canonical tags", not "Fix Canonical Tag Issues for SEO"), and `terms` only for phrases that always mean this page.

## Style

- American spelling.
- One question per page. Lead with the answer.
- Headings in sentence case that say what is under them: "Stop duplicate orders", not "Overview", "What This Means" or "Best Practices".
- Two to five sentences per paragraph. If every line is a bullet with a bold lead-in, write prose or a table instead.
- Plain sentences. No sales language, no "comprehensive", no "in today's digital landscape", no closing summary, no emoji.
- Numbered steps for procedures, with exact menu names. Tables for things with attributes. Prose for explanations.
- Say why, not only how: what breaks if you skip it, what it costs, when to choose something else.
- Cover the awkward parts vendors leave out: limits, sampling, delays, data loss, lock-in.
- Code samples must run as written. If a sample was not run against the real product, say so next to it. Placeholders look like `G-XXXXXXX`.
- If something cannot be confirmed, leave it out or say plainly that it is unconfirmed.
- Do not copy vendor text. Explain it in our own words and link the source.

## Checking

`node scripts/docs/check.mjs <book>` finds broken links and `#anchors`, missing facts, misplaced pages and passages copied between platforms. It must pass before a page is done.
