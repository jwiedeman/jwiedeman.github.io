---
title: Track conversions
summary: Create a conversion goal that matches a URL or a custom UET event, send revenue with it, choose how it is counted, and decide whether it feeds bidding.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2ctgoaltype
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2customevent
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2revenuevariables
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_convsvsallconvs
  - https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
order: 2
---

The [UET tag](doc:microsoft-advertising/setup/install) records page loads and the events you send. A **conversion goal** is a rule that says which of them count.

## Goal types

| Type | Counts | Needs code beyond the base tag |
|---|---|---|
| Destination URL | A visit to a URL that equals, begins with, contains or matches a regular expression. `http(s)` and `www` are ignored | No; yes for variable revenue |
| Event | A custom event with a matching action, category, label or value | Yes |
| Duration | Visits longer than a set time, up to 23:59:59 | No |
| Pages viewed per visit | Visits with at least a set number of pages | No |
| Product | Purchases of a product after an ad click; not in every account yet | Product data |
| Mobile app install | Installs of an app | App measurement |
| Offline | Conversions you [import](doc:microsoft-advertising/setup/server-side) | No |
| Store visits, in-store transactions | Physical store activity; not in every account yet | No |

## Create one

1. Open [[fact:microsoft-advertising#goals_path]] and select **Create**.
2. Choose **Website**, **Mobile app install** or **Offline**, then a goal category and type.
3. Name it. Goal names cannot be reused, even after deletion.
4. Set **Revenue**: none, the same value each time, or **Conversion action value may vary** with a default value.
5. Under **Advanced settings**, set the scope (all accounts or one; it cannot be changed later), **Count**, **Conversion window**, **View-through conversion window** and **Include in "Conversions"**.
6. Pick the UET tag, then for event goals choose whether the event fires on page load or on an action, and add the code.

| Setting | Options | Note |
|---|---|---|
| Count | **All** (default) or **Unique**, one per click | All for sales, Unique for leads |
| Conversion window | 1 minute to [[fact:microsoft-advertising#click_window_max]] after the click | Past conversions are not recalculated |
| View-through window | Up to [[fact:microsoft-advertising#view_window_max]] | Also needs view-through switched on for the account |
| Include in "Conversions" | On or off | Off: shown only in All conversions and ignored by automated bidding |

## Send a custom event

After the base tag:

```html
<script>
  window.uetq = window.uetq || [];
  window.uetq.push('event', 'purchase', {
    revenue_value: 49.90,
    currency: 'USD'
  });
</script>
```

This follows Microsoft's documented syntax with placeholder values; we have not run it against a live account. The action (`'purchase'`) must match the goal's Event action. Use a period for decimals, and capital letters for the currency. Other fields are listed in [UET event parameters](doc:microsoft-advertising/reference/events).

### Revenue on a destination URL goal

A destination URL goal takes revenue from an event with an **empty** action:

```javascript
window.uetq.push('event', '', { revenue_value: 49.90, currency: 'USD' });
```

That event may carry only `revenue_value` and `currency`. If the same page also sends a custom event for another goal, keep them as two separate pushes.

## Stop duplicate conversions

- **Count: Unique** for leads, so a resubmitted form counts once per click.
- **One goal per real event.** A URL goal on the thank-you page and an event goal for the purchase both count, unless one is set not to be included in Conversions.
- **Shared event ID with the Conversions API.** When the tag and the [server](doc:microsoft-advertising/setup/server-side) both send a purchase, send the same `event_id` in the tag and `eventId` on the server, with the same event name and tag ID.
- **Do not send `page_view` events** if any goal or list uses `page_view` as its event action; Microsoft warns they collide with SPA page tracking.
