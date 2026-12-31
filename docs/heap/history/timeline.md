---
title: "History and timeline"
summary: Heap was founded in 2013, bought the session replay company Auryc in 2022, became part of Contentsquare in December 2023, and released its current web SDK, heap.js 5, in June 2024.
status: proven
checked: 2026-12-22
sources:
  - url: https://contentsquare.com/press/contentsquare-completes-acquisition-heap/
    quotes:
      - "Founded in Silicon Valley in 2013"
      - "New York, December 7, 2023"
      - "it had entered an agreement to acquire Heap on September 28, 2023"
      - "This will be Contentsquare's largest acquisition to date"
  - url: https://www.heap.io/press/heap-acquires-session-replay-leader-auryc
    quotes:
      - "June 1, 2022San Francisco"
      - "announced the acquisition of digital experience leader Auryc"
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "[5.0.0] - 2024-06-25"
  - url: https://developers.heap.io/docs/heapjs-changelog
    quotes:
      - "[4.0.0] - 2018-11-06"
      - "[4.23.12] - 2026-04-20"
  - url: https://www.heap.io/blog/introducing-heap-mcp
    quotes:
      - "October 22, 2026"
      - "Introducing Heap MCP"
  - url: https://docs.contentsquare.com/en/web/heap-sideloading/
    quotes:
      - "Heap sideloading is no longer offered for new implementations."
      - "New projects collect Product Analytics data natively"
  - url: https://docs.contentsquare.com/en/web/upgrade-to-xp/from-heap-tag/
    quotes:
      - "Remove the Heap tag installation snippet from your website templates or tag management system."
  - url: https://developers.heap.io/docs/install-heapjs
    quotes:
      - "Heap will continue to support this Classic SDK with critical bug fixes and security updates."
      - "https://cdn.heapanalytics.com/js/heap-"
  - url: https://developers.heap.io/docs/web
    quotes:
      - "loads the Heap configuration script heap_config.js and SDK script heap.js"
      - "https://cdn.eu.heap-api.com - loads the Heap SDK script heap.js"
      - "we continue to offer support for the trackingServer option, which performs the same function"
      - "for the sake of backward compatibility, it's important to mention that we also provide support for the secureCookies option"
      - "If classic session replay is enabled, please add the following directives"
      - "connect-src *.auryc.com"
  - url: https://developers.heap.io/reference/userid-and-identity
    quotes:
      - "var userId = heap.userId;"
      - "heap.getUserId()"
---

| Date | What happened |
|---|---|
| 2013 | Heap is founded in Silicon Valley[^1] |
| November 2018 | heap.js 4.0.0, the oldest version in the changelog of the SDK now called Classic[^4] |
| June 1, 2022 | Heap announces it has bought Auryc, a session replay company[^2] |
| September 28, 2023 | Contentsquare agrees to buy Heap, its largest acquisition to that point[^1] |
| December 7, 2023 | The purchase is completed[^1] |
| June 25, 2024 | heap.js 5.0.0 is released[^3] |
| October 22, 2026 | Heap announces its MCP server for AI assistants[^5] |

## Where Contentsquare is taking it

Contentsquare used to let its own tag load the Heap SDK on a page ("sideloading"). It no longer offers that for new projects; its tag now collects product analytics data itself.[^6] Its guide for moving a Heap-only site to the combined Experience Platform tells you to remove the Heap snippet and install the Contentsquare tag.[^7] No retirement date for the Heap snippet appears in either company's developer documentation that we read.

## Old names in older guides

| In an older guide | Today |
|---|---|
| Snippet that loads `cdn.heapanalytics.com/js/heap-<ID>.js`[^8] | heap.js 5, loaded from `cdn.us.heap-api.com`, or `cdn.eu.heap-api.com` for EU accounts[^9] |
| `trackingServer` | `ingestServer`; the old name still works[^9] |
| `heap.userId` | `heap.getUserId()`[^10] |
| Classic session replay, `auryc.com` hosts | Replay on Contentsquare's tag, `contentsquare.net` hosts[^9] |

Heap still ships critical and security fixes for heap.js 4.[^8] Its last listed release is 4.23.12, from April 2026.[^4] To replace it, see [upgrading from heap.js 4](doc:heap/setup/install#upgrading-from-heapjs-4).
