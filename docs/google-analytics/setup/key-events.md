---
title: Key events and conversions
summary: Mark an event as a key event to count it as a result in reports. Turn it into a conversion only if you want Google Ads to bid on it.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/13128484
    quotes:
      - "Make sure you're a marketer or above to mark an event as a key event in Google Analytics."
      - "In addition to the number of events you can mark as key events, Google Analytics marks these events as key events by default"
      - "You must be an Editor or above on the Google Analytics accountat the property level to mark an existing event as a key event."
      - "You can mark up to 30 events as key events for standard properties and 50 events as key events for Analytics 360 properties."
      - "In Admin, under Data display, click Events."
      - "Mark the event as a key event by clicking the star icon next to it."
      - "Enter the name of the new event, and click the toggle next to Mark as key event."
      - "Select your preferred Default key event value and Counting method."
      - "It doesn't change historic data."
      - "allow for up to 24 hours for it to show up in standard reports"
      - "Google Analytics marks these events as key events by default: purchase (web and app)"
      - "When you enable Ads Personalization with a linked Google Ads account, these events are also marked as key events"
      - "add_to_cart add_to_wishlist begin_checkout session_start view_item view_item_list view_search_results"
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "A key event is an event that measures an action that's particularly important to the success of your business."
      - "A conversion is created from a Google Analytics event"
      - "A linked Google Ads account is required to create a new Google Analytics conversion from a key event."
      - "Google Ads conversions don't appear in standard Google Analytics reports in the Reports or Explore sections of the product."
      - "Google Analytics follows Google Ads' configuration limits."
      - "Your property may have different settings governing reporting between conversions and key events."
      - "Conversion window and Key event lookback window"
      - "designed for analyzing traffic acquisition, user behavior, and site journeys"
      - "making them ideal for measuring advertising ROI"
      - "Use the Key event reports in the Advertising section as a fallback"
      - "measure the performance of your ad campaigns and optimize your bidding strategy"
  - url: https://support.google.com/analytics/answer/13420269
    quotes:
      - "March 27, 2024 Conversions and key events Recently, we announced"
      - "events that measure actions that are important to the success of your business are now called 'key events.'"
  - url: https://support.google.com/analytics/answer/13366706
    quotes:
      - "In the \"Key events\" tab, click to the far right of a key event row. Click Change counting method."
      - "Once per event (Recommended): Counts a key event every time it's triggered."
      - "Once per session (Legacy): Counts a key event only once within a particular session."
      - "Once per session is the default counting method for all key events that were created from Universal Analytics goals"
      - "Once per event is the default counting method for all other key events."
      - "Any changes to the counting method apply to future key events only"
  - url: https://support.google.com/analytics/answer/10632359
    quotes:
      - "Enable auto-tagging in your Google Ads account"
      - "Be an administrator or editor of the Google Analytics property"
      - "In Advertising, under \"Tools\", select Conversion management."
      - "Click New conversion, then Next."
      - "Select the Google Ads account in which you want to create conversions."
      - "This feature may not be available to your Google Analytics property."
      - "are set to \"secondary\" conversion actions to prevent counting the same event twice for bidding"
      - "These settings can only be updated through Google Ads."
  - url: https://support.google.com/analytics/answer/9164320
    quotes:
      - "When you accept these recommendations, we automatically create secondary conversions in your linked Google Ads account."
  - url: https://support.google.com/analytics/answer/12195621
    quotes:
      - "An engaged session is a session that meets any of the following criteria: Lasts longer than 10 seconds Has a key event"
      - "Events such as first_visit, first_open, and session_start are excluded from the calculation of your engaged sessions"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "If you set value then currency is required for revenue metrics to be computed accurately."
order: 4
---

| | Key event | Conversion |
|---|---|---|
| What it is | An event you marked as important[^2] | An important action, created from a GA4 event and shared with a linked Google Ads account[^2] |
| Where it shows | Reports, Explore and Advertising[^2] | Advertising section and Google Ads, not Reports or Explore[^2] |
| Use it for | Understanding behavior and channels[^2] | Ad performance and bidding[^2] |
| Limit | [[fact:google-analytics#key_events_limit]] per property (50 in 360), not counting those GA4 marks by itself[^1] | Google Ads limits apply[^2] |

GA4 called key events "conversions" until March 2024.[^3] Older guides use the old word.

## Mark a key event

You need the Marketer role or higher. Google's page also asks for Editor in the steps for an event that has already arrived.[^1]

1. Open [[fact:google-analytics#events_path]].[^1]
2. If the event has already arrived, find it and click the star.[^1]
3. If it has not, click **Create event**, type the exact name, switch on **Mark as key event** and click **Create**.[^1]

It counts from that moment. Earlier events do not become key events. Allow up to 24 hours for standard reports.[^1]

GA4 marks some events by itself:[^1]

- `purchase`, always. In apps, also `first_open`, `in_app_purchase` and two store subscription events.
- `add_to_cart`, `add_to_wishlist`, `begin_checkout`, `session_start`, `view_item`, `view_item_list` and `view_search_results`, if you link Google Ads with personalized advertising on.

The second group can inflate your total key events overnight, so filter reports to the event you mean.

## Choose how it is counted

In the **Key events** tab, open the menu at the end of the row and click **Change counting method**.[^4]

- **Once per event**: every occurrence counts. This is the default and Google's recommendation.[^4] Right for purchases.
- **Once per session** counts at most one occurrence of that key event per visit. Google labels it legacy. It is the default for key events created from Universal Analytics goals.[^4]

Changes affect future data only.[^4]

### Does one lead count twice?

Suppose one visitor triggers `lead_confirmed` twice in one session on Monday and once in a new session on Tuesday. Here is how the two methods count that activity.[^4]

| Period | Once per event | Once per session |
|---|---:|---:|
| Monday | 2 | 1 |
| Tuesday | 1 | 1 |
| Total | 3 | 2 |

Neither total tells you how many distinct customers contacted you. If Monday's second trigger came from a reload, fix the [confirmation page rule](doc:google-analytics/setup/track-events#test-the-confirmation-page-rule). If it came from a second valid inquiry, counting once per session would hide it. Use your customer records to count unique leads.

## Give it a value

Send `value` and `currency` together so GA4 can compute revenue correctly.[^8] If the event has no value you can set a default when you create the key event.[^1]

For an estimated lead value, start with a group of inquiries old enough to have closed. If 100 inquiries led to five sales worth $1,000 each, the average revenue per inquiry was $50. Label that figure as an estimate. Adding it to the $5,000 in actual sales would count the same revenue twice.

## Create a Google Ads conversion

1. [Link Google Ads](doc:google-analytics/admin/link-products) and turn on auto-tagging there. You need the Editor role in GA4.[^5]
2. In GA4, go to **Advertising → Tools → Conversion management** and click **New conversion**.[^5] Google says some properties do not have this yet; create the conversion in Google Ads instead.[^5]
3. Pick the Ads account and the events, then save.[^5]

Do not count the same action twice. If your Ads account already has goals from an Analytics property, Google makes the new conversion "secondary" so that bidding does not count it twice, and you can change that only in Google Ads.[^5] Conversions you accept from GA4's suggestions are secondary too.[^6] If Ads has its own tag for the same action, check that one of the two is secondary.

Conversion numbers will not equal key event numbers. The two can use different attribution models, channels, time windows and counting methods.[^2] Use conversions to judge ads, and key events to judge the site.[^2]

## Choose few

Choose outcomes that matter to the site. A key event can make a session engaged, with exceptions such as `session_start`.[^7] If you mark `scroll` as a key event, a short visit that triggers it can qualify as engaged. Record the change date so you can explain a jump in [engagement rate](doc:google-analytics/reference/metrics).
