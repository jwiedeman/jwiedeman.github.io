---
title: Common problems
summary: Outbrain pixel and conversion faults by symptom, with cause and fix, including Pixel Tracker error messages, zero EU conversions, missing values and S2S postbacks that never register.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/troubleshoot-pixel-installation/
  - https://www.outbrain.com/help/advertisers/not-receiving-conversions/
  - https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
  - https://www.outbrain.com/help/advertisers/server2server-integrations/
  - https://www.outbrain.com/help/advertisers/pricing-billing-model/
---

## Pixel Tracker errors

| Message | Cause | Fix |
|---|---|---|
| Pixel Not Found | No pixel on the page | [Install it](doc:outbrain/setup/install) in the shared head |
| Multiple Pixels Found | The same pixel twice, often a plugin plus GTM | Remove one |
| Command Not Recognized | The event code was changed from `obApi('track', ...)` | Restore `'track'` |
| Order Value Without a Currency | `orderValue` sent alone | Add `currency` |
| Currency Not Recognized | Unsupported code | Use one of [[fact:outbrain#currencies]] |

To test without the extension, filter the network panel for `tr.outbrain`; a 200 or 304 response means it fired.

## No conversions from Europe or the UK

No supported consent signal, Outbrain (vendor 164) missing from the consent tool, or a visitor who did not accept all purposes. See [consent](doc:outbrain/setup/consent).

## Pixel active, conversion still Pending

- The rule name does not match the event name in the code, exactly and in the same case.
- The URL rule includes `https://` or a part of the address the page does not have.
- No Outbrain visitor has converted yet. Only conversions from Outbrain traffic count.
- Pixel set up through Amplify's GTM connection, which supports URL rules only; event rules need their own GTM tag.

## Wrong or missing order values

Decimals with a comma (`4,99`), no `currency`, or a fixed value expected while the page sends a different dynamic one (the dynamic value wins).

## S2S conversions missing

- `{{ob_click_id}}` was altered, or a redirect dropped `OutbrainClickId` before your server stored it.
- The postback uses different key names. `ob_click_id` and `name` are fixed.
- The `name` value differs in case from the rule.
- The request is not a GET.

Outbrain support does not debug S2S setups, so log your postbacks and their responses.

## Spend above budget

Clicks on ads served before the cap or pause are still charged, up to about 20% over.

## Account suddenly disabled

A card charge failed. Update the payment method in **Payments**.
