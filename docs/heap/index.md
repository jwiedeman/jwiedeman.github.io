---
title: Heap
summary: Product analytics that captures clicks, field changes, submits and page views without code, so events can be defined later and still cover past data. Owned by Contentsquare since December 2023 and still sold as Heap.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.heap.io/blog/how-autocapture-actually-works
    quotes:
      - "the Virtual Event that you create is retroactive to the moment you installed Heap"
      - "Users can only see and analyze Defined Events."
      - "Heap will automatically track that something was typed into the field, but will NOT capture the value"
      - "We typically advise that teams manually capture 5-10 core KPIs with our Track API"
      - "Snapshot properties are not retroactive"
  - url: https://contentsquare.com/press/contentsquare-completes-acquisition-heap/
    quotes:
      - "New York, December 7, 2023"
      - "today announced that it has completed its acquisition of leading Product Analytics Platform Heap"
  - url: https://contentsquare.com/heap/
    quotes:
      - "Your Heap tools, plan, and account still work as usual"
      - "Its advanced capabilities are now integrated in Product Analytics"
  - url: https://docs.contentsquare.com/en/web/upgrade-to-xp/
    quotes:
      - "CSQ Experience Platform is available on Pro and Enterprise plans."
      - "the upgrade ranges from no change to replacing your Heap tag with the Contentsquare tag"
  - url: https://www.heap.io/pricing
    quotes:
      - "Up to 10k monthly sessions"
      - "6 months data history"
      - "12 months data history"
      - "1 Year (Add-on Additional Years)"
      - "Add-on for Pro, included with Premier"
      - "A session is a period of activity from a single user on your app or website. It can include many pageviews or events."
      - "Extend your analysis capabilities out to 3 years."
      - "Sync Heap data to your Data Warehouse"
  - url: https://developers.heap.io/docs/web
    quotes:
      - "By default, Heap doesn't capture the contents of input fields, but does capture text from other rendered page elements."
  - url: https://developers.heap.io/docs/using-identify
    quotes:
      - "This can cause irreversible behavior with how Heap merges user profiles."
  - url: https://www.heap.io/blog/introducing-heap-mcp
    quotes:
      - "Heap MCP is read-only."
      - "October 22, 2026"
  - url: https://developers.heap.io/reference/track-1.md
    quotes:
      - "It is required that you use either the identity or user_id param, but not both."
  - url: https://www.heap.io/sample-cookie-description-for-customers
    quotes:
      - "view page, click, submit, change"
---

Heap is a product analytics tool that records what people do on a site or app from the moment its snippet is installed: page views, clicks, field changes and form submits.[^10] It belongs to Contentsquare.[^2] Nobody has to tag a button first. You later **define** an event, such as "Click Sign up", and the definition covers everything recorded since installation, within the history your plan keeps. Only defined events appear in reports; the raw data stays in the background.[^1]

## How it works

1. You [install one snippet](doc:heap/setup/install) with the ID of a Heap environment.
2. Heap captures interactions. It notes that a field was filled in, but not what was typed.[^1]
3. You [define events](doc:heap/setup/track-events) in Heap's interface, and send a few critical ones from code. Heap itself suggests coding 5 to 10 core events, such as a processed payment.[^1]
4. You [identify users](doc:heap/setup/user-id) when they log in, which joins their devices into one profile.

Since October 2026 an AI assistant can also query a Heap project through Heap's MCP server, which is read-only.[^8]

## Heap and Contentsquare

Contentsquare completed its purchase of Heap on December 7, 2023.[^2] Heap is still sold under its own name, and Contentsquare says existing Heap accounts, plans and tools work as before. The same capabilities are also part of Contentsquare's own Product Analytics.[^3]

Before you sign a long contract, know where this is heading. Contentsquare's combined product, Experience Platform, uses a single Contentsquare tag, and a site that runs only Heap has to replace the Heap snippet to move to it. It is sold on plans called Pro and Enterprise, which are not the names of [Heap's own plans](doc:heap/admin/plans).[^4] We found no end date for the Heap tag.

## When it suits you, and when not

Heap fits teams that keep asking questions they did not plan for and have little engineering time for tracking. Look elsewhere, or plan around these points, if:

- **You want long history for free.** The app keeps [[fact:heap#history_by_plan]].[^5] Keeping more means syncing to a warehouse with Heap Connect, which is an add-on for Pro and included in Premier.[^5]
- **Your pages show sensitive text.** Heap records the visible text of page elements by default, though not input contents.[^6] [Redact it](doc:heap/setup/consent) before launch.
- **Most of your events happen on a server.** Each server event must carry an identity or a Heap user ID,[^9] so for a visitor who has not logged in you have to pass the user ID along from the browser.
- **You have high traffic and low value per visit.** Heap prices by sessions, not events,[^5] so capturing more costs nothing extra but every visit counts.

Two things cannot be repaired later. Giving several people the same identity merges them for good,[^7] and properties you add with Snapshots start from the day you create them, unlike event definitions.[^1]
