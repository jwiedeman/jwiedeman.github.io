---
title: Account structure
summary: One account per legal entity, one property per brand or product, and one web stream per property. Splitting too much is harder to undo than splitting too little.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9679158
  - https://support.google.com/analytics/answer/9304153
  - https://support.google.com/analytics/answer/11525732
  - https://support.google.com/analytics/answer/11526039
  - https://developers.google.com/analytics/devguides/collection/ga4/tag-options
order: 1
---

| Level | What it is | How many |
|---|---|---|
| Account | The legal owner of the data | One per company |
| Property | One set of users and reports | One per brand or product; up to 2,000 per account |
| Data stream | A website or app that sends data | One web, one iOS, one Android per property |

Universal Analytics had a fourth level, views. GA4 has none.

## One property or several?

Ask whether the same people use both sites and whether anyone needs to see them together.

- **Same customers, same team:** one property. A shop, a blog and a help center belong together, even on different domains. Use one web stream and [cross-domain measurement](doc:google-analytics/setup/cross-domain).
- **Separate brands with separate teams:** one property each.
- **Staging and test sites:** their own property, always.
- **A client's site:** the client should own the account and [add the agency](doc:google-analytics/admin/add-users), never the reverse.

Users, audiences and history cannot be combined across properties in the free version. Two properties that should have been one stay separate.

## Why one web stream

Google recommends a single web stream so that one journey stays one session. Each stream has its own ID and its own session cookie, so a visit that crosses two streams is split. Tell sites apart with the **Hostname** dimension instead.

## Restricting who sees what

In the free version, anyone with access to a property sees everything in it, apart from [cost and revenue limits](doc:google-analytics/admin/roles). If a team must not see another's data, it needs its own property.

Analytics 360 adds two tools, both charged for:

- **Subproperty**: a filtered copy of one property, with its own users. Up to 400 per source.
- **Roll-up property**: several properties combined, up to 200. It starts from the day a source is added.
