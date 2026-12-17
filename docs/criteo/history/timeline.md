---
title: Timeline
summary: Criteo was founded in Paris in 2005, listed on Nasdaq in 2013, bought into retail media in 2016, was fined €40 million by France's CNIL in 2023, and added Conversion Events for non-sale goals in 2026.
status: reviewed
checked: 2026-12-16
sources:
  - https://en.wikipedia.org/wiki/Criteo
  - https://cnil.fr/fr/node/163655
  - https://help.criteo.com/kb/guide/en/new-conversion-events-P8his1OiOc.md
  - https://help.criteo.com/kb/guide/en/switching-to-the-dynamic-loader-for-criteo-onetag-2khAnEokH0.md
order: 1
---

| Date | Event |
|---|---|
| 2005 | Founded in Paris by Jean-Baptiste Rudelle, Franck Le Ouay and Romain Niccoli |
| April 2008 | First product launched |
| October 2013 | Listed on Nasdaq as CRTO |
| October 2016 | Buys HookLogic, a retail ad exchange and attribution company |
| 2020 | Self-service retail media platform launched |
| December 2021 | Announces the purchase of IPONWEB |
| June 2023 | The CNIL fines Criteo €40 million, mainly for not verifying consent |
| February 2025 | Michael Komasinski becomes chief executive |
| End of 2025 | Criteo announces it will move its legal home from France to the United States by way of Luxembourg |
| February 2026 | Conversion Events let advertisers optimize for leads and other non-sale actions |

Dates other than the CNIL fine and Conversion Events come from Wikipedia's summary.

## Old tag code

The **static loader**, `//static.criteo.com/js/ld/ld.js` with no partner ID, is the older version of the OneTag loader. Criteo asks everyone still using it to switch to the dynamic loader, `//dynamic.criteo.com/js/ld/ld.js?a=PARTNER_ID`. Event code (`window.criteo_q.push(...)`) stays the same.
