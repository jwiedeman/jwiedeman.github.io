---
title: Enhanced conversions
summary: Send the customer's email or phone with UET events, hashed or plain, so Microsoft can match conversions that lost their click ID or cookie.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.ads.microsoft.com/apex/index/3/en/60178
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
order: 3
---

Enhanced conversions add the customer's email address or phone number to UET events. Microsoft uses them to credit conversions that cookies and click IDs missed. For the general idea, see [enhanced conversions](doc:concepts/tracking/enhanced-conversions).

Microsoft's help page for this renders only in its help center app, so this page relies on that article as quoted in search results and on the Conversions API guide. Treat the code below as unconfirmed against a live page.

## Turn it on

Enhanced conversions are switched on per conversion goal, during goal setup. The API shows the same switch as `IsEnhancedConversionsEnabled` on each goal.

## Send the data with the tag

For every event on the page:

```javascript
window.uetq = window.uetq || [];
window.uetq.push('set', { pid: {
  em: 'customer@example.com',
  ph: '+15035550123'
}});
```

Or only with one custom event, by adding the same `pid` object to that `'event'` push. If you have only one of the two, set the other to an empty string.

- **Email** can be sent plain; Microsoft lowercases and hashes it. If you hash it yourself, follow the Conversions API rules: trim, remove dots and `+alias` from the part before `@`, lowercase, SHA-256, lowercase hex. Microsoft's help article states fewer steps than the API guide; following the stricter one is safer.
- **Phone** must be formatted by you in E.164 (`+` and country code). Hashing is optional.

Microsoft says it keeps advertiser-supplied hashed data for enhanced conversions for 30 days.

## Server and offline

The [Conversions API](doc:microsoft-advertising/setup/server-side) takes the same identifiers as `em` and `ph`, already hashed, on every event type. Microsoft strongly recommends sending them whenever you have them and are allowed to.

## Before you send it

Only send data the visitor agreed to share for advertising, and never put it in a URL. Where [consent](doc:microsoft-advertising/setup/consent) is denied, leave `pid` out.
