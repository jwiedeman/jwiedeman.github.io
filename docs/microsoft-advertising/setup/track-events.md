---
title: Track conversions
summary: Create a conversion goal that matches a URL or a custom UET event, send revenue with it, choose how it is counted, and decide whether it feeds bidding.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2ctgoaltype
    quotes:
      - "Count user visits to specific webpages as conversions."
      - "http(s) and www are ignored (rest of the string must match)"
      - "Regular Expression: A regular expression uses special characters to enable wildcard and flexible matching."
      - "(range - 1 second to 23 hours, 59 minutes, and 59 seconds)"
      - "The minimum number of pages that a user must visit in a single session"
      - "Not everyone has this feature yet."
      - "Count every time someone installs your app as a conversion."
      - "Count every time a product is purchased via an ad click."
      - "Track when your ad leads to a conversion outside of your website."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uetv2creategoal
    quotes:
      - "after you choose a name for your conversion goal, the same name may not be used again in the future"
      - "This option is only available for destination URL and event conversion goals."
      - "Set the Scope of this goal to all accounts or a specific account."
      - "(choose Track event on inline action or Track event on page load)"
      - "Select Business website to track conversions on your website."
      - "in a case insensitive way"
      - "Select Simplified setup."
      - "Button clicks, purchases, checkouts, and subscriptions can all be detected."
  - url: https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
    quotes:
      - "There are two choices, and if you do not set a value the default is All"
      - "The maximum value supported is 129600 minutes (90 days)."
      - "The maximum value supported is 43200 minutes (30 days)."
      - "Past conversions aren't affected."
      - "Once you set scope, you can't change it."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2howctworks
    quotes:
      - "The default is 30 days."
      - "If you have install the same UET tag twice on conversion pages, conversions will be double counted."
      - "It is also possible that multiple goals match with the one user event thus increasing #conversions."
      - "Microsoft Advertising does not currently include any functionality to detect or eliminate test, fraudulent or duplicate conversions."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_viewthroughconv
    quotes:
      - "By default, all UET-based conversion goals are set with a view-through conversion window of 1 day."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_convsvsallconvs
    quotes:
      - "will result in these conversions no longer factoring into automated bidding calculations"
      - "you can still track it using the"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2customevent
    quotes:
      - "window.uetq.push('event', 'Event action', {});"
      - "The code inside the <script></script> tag should be instantiated when the user action (for example, a button click) is complete."
      - "Every action that we detect that matches your conversion goal will be counted as one conversion."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2revenuevariables
    quotes:
      - "it must use a period for decimals (as in 12.34), not a comma (as in 12,34)"
      - "You must pass the currency value in capital letters."
      - "If not, the value is treated as being in the account currency"
      - "For a destination URL goal, just leave the event action empty (as in, 'event', '')."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
    quotes:
      - "can only have revenue_value and currency parameters in the event"
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "use the same UET tagId, eventId, and eventName to support deduplication"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_taghelper
    quotes:
      - "select Test this conversion goal"
      - "Enter your landing page URL in the helper and select Start test."
order: 2
---

The [UET tag](doc:microsoft-advertising/setup/install) records page loads and the events you send. A **conversion goal** is a rule that says which of them count.

## Goal types

| Type[^1] | Counts | Code beyond the base tag |
|---|---|---|
| Destination URL | A visit to an address that equals, begins with, contains or matches a regular expression. `http(s)` and `www` are ignored | Only to send revenue |
| Event | A custom event with a matching action, category, label or value | Yes |
| Duration | Visits longer than a set time, up to 23:59:59 | No |
| Pages viewed per visit | Visits with more than a set number of pages | No |
| Mobile app install | Installs of an app | No UET |
| Offline | Sales you [import](doc:microsoft-advertising/setup/server-side) | No UET |
| Product, store visits, in-store transactions | Not in every account yet | |

Use an event goal for sales and leads if you can edit the site. A URL goal is quicker, but it also counts a reload or a bookmark of the thank-you page.

## Create one

1. Open [[fact:microsoft-advertising#goals_path]] and select **Create**.
2. Select **Business website**, then a goal category and a goal type.
3. Name it. A name cannot be used again, so do not spend "Purchase" on a test.
4. Set the revenue: the same value each time, or **Conversion action value may vary** with a default.
5. Set the **Advanced settings** (below) and pick the UET tag.
6. For an event goal, choose whether it fires on page load or on an action, and add the code.[^2]

Some accounts also offer **Simplified setup**, which finds button clicks and purchases on your site and needs no code.[^2]

| Setting | Options | Note |
|---|---|---|
| Scope | One account or all | Cannot be changed later[^3] |
| Count | **All** (the default) or **Unique**, one per ad click[^3] | All for sales, Unique for leads |
| Conversion window | 1 minute to [[fact:microsoft-advertising#click_window_max]] after the click[^3] | 30 days unless you change it[^4] |
| View-through window | 1 minute to [[fact:microsoft-advertising#view_window_max]][^3] | 1 day unless you change it[^5] |
| Include in "Conversions" | On or off | Off: shown only under All conversions, and automated bidding ignores it[^6] |

A new window applies only from then on.[^3] What these settings do to your reports is in [attribution](doc:microsoft-advertising/use/attribution).

## Send a custom event

After the base tag:

```html
<script>
  window.uetq = window.uetq || [];
  window.uetq.push('event', 'purchase', {
    revenue_value: 49.90,
    currency: 'USD',
    event_id: 'ORDER-1234'
  });
</script>
```

The sample follows Microsoft's documented syntax; we have not run it against a live account. The action (`'purchase'`) must match the goal's event action, though upper and lower case do not matter.[^2] Send it when the action is complete, not when the button is pressed.[^7]

Use a period for decimals and capitals for the currency. If you sell in more than one currency, always send `currency`: without it, 5,000 yen is recorded as 5,000 of your account's currency.[^8] The other fields are in [UET event parameters](doc:microsoft-advertising/reference/events).

### Revenue on a destination URL goal

A URL goal takes revenue from an event with an **empty** action:[^8]

```javascript
window.uetq.push('event', '', { revenue_value: 49.90, currency: 'USD' });
```

That event may carry only those two fields.[^9] If the page also sends an event for another goal, use two pushes.

## Stop duplicate conversions

Apart from matching a shared event ID (last point), Microsoft does not look for duplicate or test conversions.[^4] You prevent them:

- **One UET tag per page.** The same tag installed twice doubles every conversion.[^4]
- **One goal per real event.** If a URL goal and an event goal both match a purchase, both count.[^4] Exclude one from Conversions.
- **Unique counting for leads,** so a form sent twice counts once per click.
- **A shared ID.** If the tag and the [Conversions API](doc:microsoft-advertising/setup/server-side) report the same purchase, use the same tag ID, event name, and event ID (`event_id` in the tag, `eventId` on the server).[^10]

## Test it

In the goal list, hover over the goal's **Tracking status** and select **Test this conversion goal**. Open UET Tag Helper, enter your landing page, select **Start test** and complete the action on your site. The helper reports whether it found the conversion.[^11]
