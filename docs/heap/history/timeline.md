---
title: Timeline
summary: Heap launched in 2013 with capture-everything analytics, released heap.js 5 in 2024, and became part of Contentsquare in December 2023 while keeping its name.
status: reviewed
checked: 2026-12-16
sources:
  - https://contentsquare.com/press/contentsquare-completes-acquisition-heap/
  - https://contentsquare.com/blog/contentsquare-signs-agreement-acquire-heap/
  - https://contentsquare.com/heap/
  - https://developers.heap.io/docs/heapjs-5-changelog
  - https://developers.heap.io/docs/frequently-asked-questions
  - https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data
  - https://www.heap.io/pricing
  - https://developers.heap.io/docs/install-heapjs
  - https://developers.heap.io/reference/userid-and-identity
  - https://developers.heap.io/docs/web
---

| Date | What happened |
|---|---|
| 2013 | Heap founded in Silicon Valley, built on automatic capture of every interaction |
| March 18, 2020 | Landing page hash and query properties added; no data before this date |
| September 28, 2023 | Contentsquare agrees to buy Heap |
| December 7, 2023 | Acquisition completed; Contentsquare calls it its largest |
| June 2024 | heap.js 5 released (5.0.0 on June 25), replacing the classic heap.js 4 |
| By 2026 | Heap's session replay runs on Contentsquare's tag, and its AI assistant is Contentsquare's Sense |

Heap is still sold and supported as Heap. Contentsquare also offers Heap's capabilities inside its own Product Analytics, and states that existing Heap accounts keep working unchanged. Contentsquare has announced no end date for Heap.

## Old names in older guides

| In an older guide | Today |
|---|---|
| heap.js 4, snippet loading `cdn.heapanalytics.com/js/heap-<ID>.js` | heap.js 5, loading from `cdn.us.heap-api.com` |
| `_hp2_` cookies | `_hp5_` cookies |
| `trackingServer` | `ingestServer` |
| Classic session replay (`auryc.com` domains) | Session replay on Contentsquare's tag |
| `heap.userId` | `heap.getUserId()` |
