---
title: Bot rules
summary: Turn on the IAB bot list and add your own user-agent and IP rules for each report suite, knowing they remove bots only from the moment you save them.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/bot-removal/bot-removal.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/bot-removal/bot-rules.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/df-faq.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/exclude-ip.md
order: 17
---

Bot rules remove automated traffic before it reaches reports. Hits that match are stored apart and shown only in the **Bots** and **Bot Pages** reports; they are not in data feeds either. Expect visits to fall and conversion rates to rise when you turn them on, and warn whoever owns the KPIs first.

## Turn them on

1. Open [[fact:adobe-analytics#rs_settings_path]] → **General → Bot Rules**.
2. Tick **Enable IAB Bot Filtering Rules**. This uses the IAB's International Spiders & Bots List, which is maintained for you. Adobe recommends it as the minimum.
3. Add **custom rules** for bots the list misses:
   - **User agent** contains or starts with a string, optionally with up to a pipe-separated "does not contain" list. Matching is case-insensitive.
   - **IP address** or **IP range**.
4. Save. Rules apply to hits processed from then on.

The screen holds 500 rules; beyond that, use **Import File** and **Export Bot Rules** with a CSV. A "contains" string can be 100 characters and the "does not contain" list 255.

Turn on bot filtering on a small report suite first if you can, to see the effect before it hits the main one.

## Bots the rules miss

Modern bots run real browsers with ordinary user agents and rotating IPs. Rules do not catch them. Adobe's suggested workaround uses tools you already have:

1. Build a segment for bot-like behavior: single-page visits, one unusual landing page, odd screen sizes, no referrer, all new visitors.
2. Export the ECIDs in that segment with Data Warehouse.
3. Upload them as a customer attribute such as "Bot flag".
4. Exclude the flag in a segment and apply it in a virtual report suite.
5. Repeat monthly.

This hides bots from reports, including past dates, but does not remove them from server calls or data feeds.

## Web SDK bot score

Data sent through the Edge Network can also get a datastream **bot detection** score from 0 to 1. Analytics bot rules ignore it. To use it, map the context data value `a.x.botdetection.score` to an eVar with a processing rule, set the eVar to expire after **Hit**, and exclude high scores with a segment. eVars are text, so compare with "equals 1" or "starts with 0.9", not numbers.

## Related settings

- **Exclude by IP** (**Admin → Report Suites → Edit Settings → General → Exclude by IP**) removes your own offices and test systems. It runs before bot rules.
- Bot traffic counts toward latency: Adobe lists bot filtering as one way to reduce processing delays on busy report suites.
