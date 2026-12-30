---
title: Filter internal and spam traffic
summary: Mark your own IP addresses as internal, then activate a data filter. Filtered data is gone for good, so test first.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10104470
    quotes:
      - "the excluded data is never processed and will never be available in Analytics or BigQuery"
      - "If you want to hide data from certain reports without permanently filtering out the data, use report filters instead."
      - "You need the Editor role at the property level to identify internal traffic and create, edit, and delete data filters."
      - "Click Show more. Click Define internal traffic. Click Create."
      - "internal is the default value"
      - "In IP address > Value, enter an address or range of addresses"
      - "In Admin, under Data collection and modification, click Data filters."
      - "Choose Exclude to filter out events where the value of the traffic_type parameter matches the name you entered"
      - "Testing: Analytics identifies matching data with the \"Test data filter name\" dimension"
      - "A data filter can take between 24 - 36 hours to apply."
      - "Rows: Test data filter name, Event name"
      - "Values: Event count"
      - "You can't filter out internal traffic from app users."
      - "You can also manually add the parameter to your events."
      - "You can create up to 10 data filters per property."
  - url: https://support.google.com/analytics/answer/10108813
    quotes:
      - "Developer traffic: Filter out activity from developers who use debug mode."
      - "Web hostname traffic: Filter excluded domains where your property's event data comes from."
      - "All active \"Include only\" data filters are unioned and applied first as a group, followed sequentially by any active \"Exclude\" filters."
      - "Data filters do not affect historical data."
  - url: https://support.google.com/analytics/answer/9164320
    quotes:
      - "September 21, 2026 Hostname filters Google Analytics now supports Include data filters for hostnames, allowing you to create an allowlist of approved domains"
      - "Hostname Include filters will not be applied to events sent from the Measurement Protocol"
      - "Include filters will automatically block events with empty hostnames"
  - url: https://support.google.com/analytics/answer/13420269
    quotes:
      - "Bot traffic is identified using a combination of Google research and the International Spiders and Bots List"
      - "to the best of our ability"
order: 10
---

Events excluded by an **Active** data filter are permanently lost from reports and BigQuery. **Testing** labels matching data so you can check the rule first. If you only want to hide events in one report, use a report filter.[^1]

## Exclude your own visits

You need the Editor role.[^1] Marking traffic and filtering it are separate steps, and the second is easy to miss.

**Mark it**[^1]

1. Open [[fact:google-analytics#tag_settings_path]].
2. Click **Show more → Define internal traffic → Create**.
3. Name the rule, keep `traffic_type` as `internal`, add your office IP address or range, and click **Create**.

**Filter it**[^1]

1. Open [[fact:google-analytics#filters_path]].
2. Click **Create filter → Internal traffic**, choose **Exclude**, and use the same `traffic_type` value.
3. Set it to **Testing**. After 24 to 36 hours, open a free-form exploration with the **Test data filter name** dimension and check that only your visits are marked.
4. Change it to **Active** only after checking both a matching visit and a visit that should pass through.

### Check the filter before activating it

In a [free-form exploration](doc:google-analytics/use/explorations#build-a-table), put **Test data filter name** and **Event name** in Rows and **Event count** in Values.[^1] Leave the table unfiltered while you check both visits.

| Test | Expected result for an office IP rule |
|---|---|
| Visit from the office network | Your test filter's name appears beside the event |
| Visit over an unrelated network outside the IP range | The event arrives without that filter's name |

Use a different recognizable event for each visit so you can tell them apart. If neither event appears, check [event collection](doc:google-analytics/troubleshoot/debugging) first. If both carry the filter name, check the IP range and whether both devices used the same company VPN.

IP rules miss staff at home or on phones, and internal traffic from apps cannot be filtered at all.[^1] On the web you can set the parameter yourself[^1] when an employee is signed in. Put this above `gtag('js', ...)`, so that it applies to the first page view too:

```javascript
gtag('set', 'traffic_type', 'internal');
```

This snippet has not been tested on a live property. Run it only for confirmed staff visits. An unconditional call on a shared page would mark customer traffic too.

## Exclude debug sessions

Create a **Developer traffic** filter. It removes events sent in [debug mode](doc:google-analytics/troubleshoot/debugging).[^2]

## Keep out other sites

Anyone can copy your measurement ID onto their own site. Create a **Web hostname traffic** filter,[^2] choose the include option and list your domains. Include filters for hostnames arrived in September 2026; before that you could only exclude spam domains one by one.[^3]

First list every domain that legitimately sends data: the shop, the booking tool, the translated site. Anything you forget is lost, so run this filter in **Testing** first too. Events without a hostname are blocked too. Measurement Protocol events are not affected.[^3]

## Bots

Known bots are removed automatically, using Google's research and an industry list, but only as far as Google can recognize them.[^4] For the rest, look for a sudden rise in direct visits with almost no engagement from one city or screen size, and exclude them in reports.

## Limits

Ten filters per property.[^1] GA4 combines active include filters first, then applies active exclusions. Filters never change past data.[^2]

For example, if one include filter permits the shop hostname and another permits the booking hostname, either can qualify. An active internal traffic exclusion can still remove staff visits to both.[^2]
