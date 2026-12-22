---
title: Bot rules
summary: Turn on the IAB bot list and add your own user-agent and IP rules for each report suite, knowing they act only on traffic that arrives after you save them.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/bot-removal/bot-rules.md
    quotes:
      - 'all incoming traffic is compared against the defined rules'
      - 'Bot traffic data is stored in a separate repository for display in the Bots and Bot Pages reports.'
      - 'Removing bot traffic typically reduces the volume of traffic and conversion metrics.'
      - 'removing bot traffic results in increased conversion rates'
      - 'communicate with stakeholders to make sure they can make the necessary adjustments to key performance indicators'
      - 'first removing bot traffic from a small report suite to estimate the potential impact'
      - 'We recommend that you select this option at a minimum.'
      - 'Adobe updates this list from the IAB on a monthly basis.'
      - 'The user interface allows for 500 rules to be manually defined.'
      - 'Multiple conditions are matched using "or".'
      - 'Multiple values can be specified by including one value per line.'
      - 'field is limited to 100 characters. The does not contain list is limited to 255 characters'
      - 'All string matches are case-insensitive.'
      - 'Provide the start and end ranges of the IP addresses to match.'
      - 'The change should take effect within 30 minutes.'
      - 'are billed as [server calls.]'
      - 'the last octet is replaced with a 0, and IP exclusion rules should be updated'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/bot-removal/bot-removal.md
    quotes:
      - 'uses the [IAB''s]'
      - 'Analytics bot rules don''t use the bot score'
      - 'adds a bot score from `0` through `1` to each event'
      - 'copies the context data variable `a.x.botdetection.score` to an eVar'
      - 'so that each score applies only to the event that it came from'
      - 'eVar values are text, so segments can''t compare bot scores numerically.'
      - 'Pass your visitor''s ECID into this new declared ID'
      - 'single access visits, unusual user agents, unknown device/browser information, no referrers, new visitors, unusual landing pages'
      - 'use Data Warehouse to extract all the ECIDs associated with this segment'
      - 'Add ''Bot Flag'' as a Customer attribute schema dimension.'
      - 'uses this segment to filter out the identified bots'
      - 'you have a list of ECIDs that must be filtered from historical data'
      - 'Set at least a monthly reminder to identify and filter new bots'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/df-faq.md
    quotes:
      - 'Data feeds do not include bots filtered by [Admin console bot rules]'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/exclude-ip.md
    quotes:
      - 'internal website activities, site testing and employee usage'
      - 'You can exclude up to 50 different IP addresses.'
      - 'Hits excluded by IP address are billed as [server calls]'
      - 'Excluded hits are still visible in [Data feeds]'
      - 'select **[!UICONTROL Exclude by IP]**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - 'Any IP addresses that you explicitly exclude from reporting are flagged during this step.'
      - 'Apply standard or custom bot filtering to exclude that data from reporting.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - 'can greatly reduce latency if your report suite is frequented by bots or crawlers'
order: 17
---

Bot rules remove automated traffic before it reaches reports. Hits that match are stored apart and shown only in the **Bots** and **Bot Pages** reports.[^1] They are not in data feeds either,[^3] but Adobe still bills them as server calls.[^1] Traffic and conversion counts usually fall and conversion rates often rise when you turn the rules on, so warn whoever owns the KPIs first.[^1]

## Turn them on

1. Open [[fact:adobe-analytics#rs_settings_path]] → **General → Bot Rules**.[^1]
2. Tick **Enable IAB Bot Filtering Rules**. This uses the IAB's International Spiders & Bots List,[^2] which Adobe refreshes monthly and recommends as the minimum.[^1]
3. Add **custom rules** for bots the list misses.[^1] Conditions within one rule are joined with "or":
   - **User agent** contains or starts with a string, optionally with a "does not contain" list, one value per line. Matching is not case-sensitive.
   - **IP address**, with `*` as a wildcard.
   - **IP range**, with a start and an end.
4. Save. Rules act on incoming hits only, within about 30 minutes.[^1]

The screen holds 500 rules; beyond that, use **Import File** and **Export Bot Rules** with a CSV. A "contains" string can be 100 characters and the "does not contain" list 255.[^1]

Adobe suggests turning on bot filtering for a small report suite first, to see the effect before it hits the main one.[^1]

## Bots the rules miss

A bot that sends an ordinary browser's user agent from changing IP addresses gives these rules nothing to match. Adobe's suggested workaround identifies such bots by behavior:[^2]

1. Pass each visitor's ECID into a declared ID, so that customer attributes can be matched to it.
2. Build a segment for bot-like behavior: single-page visits, unusual landing pages, unknown devices, no referrer, new visitors.
3. Export the ECIDs in that segment with Data Warehouse.
4. Upload them as a customer attribute such as "Bot Flag".
5. Exclude the flag in a segment and apply it in a virtual report suite.
6. Repeat at least monthly.

This also filters past dates in the virtual report suite.[^2] The underlying report suite is unchanged.

## Web SDK bot score

Data sent through the Edge Network can also get a datastream **bot detection** score from 0 to 1. Analytics bot rules ignore it. To use it, map the context data value `a.x.botdetection.score` to an eVar with a processing rule, set the eVar to expire after **Hit**, and exclude high scores with a segment. eVars are text, so compare with "equals 1" or "starts with 0.9", not numbers.[^2]

## Related settings

- **Exclude by IP** (**Admin → All admin → Exclude by IP**) removes your own offices and test systems, up to 50 addresses. Excluded hits are still billed and still appear in data feeds, marked `exclude_hit = 4`.[^4] It runs before bot rules.[^5]
- If the suite replaces the last octet of IP addresses with 0, write IP rules that match a zero at the end.[^1]
- On suites that many bots visit, Adobe says bot filtering can greatly reduce processing delays.[^6]
