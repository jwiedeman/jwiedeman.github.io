---
title: Timeline
summary: Hotjar was founded in 2014, bought by Contentsquare in 2021 and merged into it in 2025; since August 2026 existing accounts have been getting notice of a move to Contentsquare, and new ones can no longer be created.
status: proven
checked: 2026-12-22
sources:
  - url: https://contentsquare.com/press/contentsquare-acquires-hotjar/
    quotes:
      - "Founded in 2014, it has always been a fully remote/distributed company."
      - "David Darmanin"
      - "Wednesday, September 1, 2021"
      - "will continue to operate independently for the foreseeable future"
  - url: https://groups.google.com/a/thatmuch.fr/g/marathon/c/Fqrlb68a5Kk
    quotes:
      - "as of July 1, 2025, Hotjar’s business has been fully transferred to Contentsquare"
      - "your Agreements with Hotjar have been transferred to Content Square SAS"
      - "Contentsquare is now the data controller for your account data instead of Hotjar."
  - url: https://www.responsly.com/blog/hotjar-surveys-alternative/
    quotes:
      - "since August 26, 2026 existing accounts have been getting 30-day notices before they switch to the Contentsquare Growth plan"
      - "Transferred to Contentsquare, where surveys are called Voice of Customer (VoC)"
      - "Only the Account Owner can opt out."
      - "New Hotjar accounts can no longer be created, hotjar.com redirects to Contentsquare"
      - "October 4th 2026"
  - url: https://contentsquare.com/hotjar/
    quotes:
      - "It's no longer possible to create a new account on Hotjar."
  - url: https://humblytics.com/blog/hotjar-pricing
    quotes:
      - "Basic, Plus, Business and Scale, priced in daily session counts, was the Hotjar model"
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - 'POLL_DONE:new h({key:"_hjDonePolls"'
      - '"Poll #"+n.id+" has matched."'
      - "t.tagRecording=function(e){h(e)},t.trigger=function(e){l(e)}"
      - "t.event=function(e){l(e),h([[e[0]]])}"
---

| Date | What happened |
|---|---|
| 2014 | Hotjar is founded, with David Darmanin as founder, and works remotely from the start[^1] |
| 1 September 2021 | Contentsquare announces the acquisition and says the two companies will operate independently "for the foreseeable future"[^1] |
| 1 July 2025 | Hotjar's business is fully transferred to Contentsquare. Customer agreements pass to Content Square SAS, which becomes data controller for account data, according to the notice Hotjar sent to account owners and billing contacts[^2] |
| 26 August 2026 | Contentsquare starts giving existing accounts 30 days' notice of a switch to its own platform, by third-party accounts of its FAQ. The Account Owner can opt out[^3] |
| By 4 October 2026 | hotjar.com redirects to Contentsquare,[^3] whose page says new Hotjar accounts cannot be created[^4] |

We could not find the date on which sign-ups closed, or a published end date for accounts that opted out of the move.

## Names you may meet

- **Basic, Plus, Business and Scale** were the plan tiers, priced by daily sessions.[^5]
- **Polls** is what the script still calls surveys, in cookie names such as `_hjDonePolls` and in debug messages.[^6]
- **Triggers** and **tags** were separate JavaScript calls. Both still run, and an [event](doc:hotjar/setup/track-events) now does the work of both.[^6]
- **Voice of Customer** is Contentsquare's name for surveys.[^3]
