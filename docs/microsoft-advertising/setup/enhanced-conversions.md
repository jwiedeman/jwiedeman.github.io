---
title: Enhanced conversions
summary: Send the customer's email or phone with a conversion, hashed, so Microsoft can match sales that lost their click ID or cookie. It is switched on for each goal.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_enhancedconversions
    quotes:
      - "Select Turn on Enhanced conversions."
      - "Selecting Enhanced Conversion will only apply to the current conversion goal."
      - "right after the base UET tag"
      - "Option 1: Set the email address and phone number for all events fired from page (including pageLoad)"
      - "window.uetq.push('event', 'MyAction', { 'pid': {"
      - "you can replace the variable name with an empty string"
      - "If we detect that the email address is not formatted and hashed, we will do it for you"
      - "you have to format the data yourself, but hashing it is optional"
      - "we will hash it in the browser before we collect it"
      - "For offline conversions, both formatting and hashing the data is mandatory"
      - "We detect that it has not been hashed and send an error in the upload status."
      - "If it doesn't contain an msclkid, the file will be rejected."
      - "In the last two columns, add the hashed versions"
      - "Remove any periods that come before"
      - "Remove any accents"
      - "Format phone numbers according to the E.164 standard."
      - "Hash the data using the SHA-256 algorithm"
      - "we match it to data collected from users signed into Microsoft properties (Outlook, Microsoft Edge, and other Microsoft services) while they view or click on ads"
      - "Microsoft will discard and delete any unmatched data."
      - "data retention period for hashed PII provided by advertisers for Enhanced conversions for Microsoft Advertising is 30 days"
      - "The account must have a goal with enhanced conversions turned on before setting IsEnhancedConversionsEnabled=true for an API goal entity."
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "Remove any alias (e.g., +alias) from the end of the user portion."
      - "format the result as a lowercase hexadecimal string"
      - "we strongly recommend sending hashed email addresses and phone numbers for all users when available"
      - "These can be included in the em and ph parameters across all event types."
      - "The invalid field is removed and returned as a warning."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uet_tms_gtm
    quotes:
      - "Select the checkbox for Send enhanced conversion values."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uettechnicalsafeguards
    quotes:
      - "These identifiers are used only for estimated conversion modeling and attribution, not for personalization."
order: 3
---

Enhanced conversions add the customer's email address or phone number to a conversion. Microsoft matches it to people who were signed in to Outlook, Edge or another Microsoft service when they saw or clicked your ad.[^1] It recovers some sales that cookies and click IDs missed, and only from those signed-in people. For the general idea, see [enhanced conversions](doc:concepts/tracking/enhanced-conversions).

## Turn it on

In [[fact:microsoft-advertising#goals_path]], create a **Website** goal or open one, and select **Turn on Enhanced conversions** on the page for goal category and type. It applies to that goal only, so repeat it for each one. Through the API, `IsEnhancedConversionsEnabled` works only after one goal in the account was switched on in the interface.[^1]

## Send the data with the tag

Right after the base UET tag, for every event on the page including the page load:[^1]

```html
<script>
  window.uetq = window.uetq || [];
  window.uetq.push('set', { pid: {
    em: 'customer@example.com',
    ph: '+15035550123'
  }});
</script>
```

Or with one event only:

```javascript
window.uetq.push('event', 'purchase', { pid: { em: 'customer@example.com', ph: '' } });
```

If you have only one of the two, leave the other as an empty string.[^1] The samples follow Microsoft's syntax; we have not run them against a live account.

In Google Tag Manager, tick **Send enhanced conversion values** in the UET tag and choose the variables.[^3]

## Format and hash

| Route | Email | Phone |
|---|---|---|
| UET tag | Plain is fine; UET formats and hashes it in the browser[^1] | You format it; hashing is optional[^1] |
| Offline upload | You format and hash it[^1] | You format and hash it[^1] |
| [Conversions API](doc:microsoft-advertising/setup/server-side) | You format and hash it[^2] | You format and hash it[^2] |

For an email address:[^1]

1. Remove spaces and accents, and make it lower case.
2. In the part before `@`, remove every dot, and remove `+` and what follows it.
3. Hash with SHA-256, written as lowercase hexadecimal.[^2]

Step 2 applies to every address, not only Gmail. A hash you prepared for another ad platform may therefore not match here.

Phone numbers use E.164: a `+`, the country code, then digits, such as `+14255551234`.[^2]

## Offline uploads

The import template has two extra columns at the end for hashed email and phone. Unhashed values give an error. If the goal does not have enhanced conversions on, rows with a click ID are imported without the extra fields, and a file without click IDs is rejected.[^1]

## What happens to the data

Microsoft keeps the hashes for 30 days and deletes what it cannot match.[^1] It says they are used for attribution and modeling, not for personalization.[^4]

Send only what the visitor agreed to share for advertising. Where [consent](doc:microsoft-advertising/setup/consent) is denied, leave `pid` out.
