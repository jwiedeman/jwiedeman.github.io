---
title: "Separating test data"
group: "Testing"
order: 3
summary: "How to keep staging and test orders out of live reports, and which vendors' test modes still count."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/developer-environments
    quotes:
      - "We recommend that you set up a separate project for your development environment."
      - "hard to detangle in later stages of a project"
      - "they are counted once per project"
  - url: https://amplitude.com/docs/admin/account-management/self-service-data-deletion-in-amplitude
    quotes:
      - "Self-service Data Deletion is available on the Growth and Enterprise plans."
      - "Self-service data deletion requires Administrator privileges. After you submit a deletion request, you can't cancel it."
      - "For events, select the specific events to delete."
      - "Under Time Range, set the beginning and ending dates for the data you want to delete."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api
    quotes:
      - "are not dropped. They flow into Events Manager and are used for targeting and ads measurement purposes."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events
    quotes:
      - "Events sent to the validation server don't show up in reports."
      - "The validation server does not validate the"
  - url: https://docs.stripe.com/sandboxes
    quotes:
      - "the payments you create aren’t processed by card networks or payment providers"
  - url: https://help.shopify.com/en/manual/checkout-settings/test-orders
    quotes:
      - "Test orders and simulated transactions don't display in your payouts or sales reports, but test orders might be counted in your store's conversion rate."
      - "Customers can't place live orders when your payment providers are in store-wide test mode."
      - "If you're using Shopify Payments, then you can test a single checkout session without affecting live sales"
  - url: https://plausible.io/docs/troubleshoot-integration
    quotes:
      - "The Plausible script automatically disables itself on localhost."
  - url: https://amplitude.com/docs/get-started/create-project
    quotes:
      - "Always create a test project or a dev environment for each production project to test your instrumentation."
---

Send test traffic to a separate property or project, chosen by hostname. Filtering it out afterward is a poor second choice, because stored data is hard to clean. Amplitude, for one, offers deletion only to administrators on its Growth and Enterprise plans, and the tool picks events by name and date range, so real purchases go with the test ones.[^2] It tells you to create a test project for each live one.[^8] Mixpanel gives the same advice and warns that mixed data is hard to untangle later.[^1]

## Choose the destination by hostname

List the live hostnames and treat everything else as a test. The reverse, a list of test hostnames, fails the first time a host creates a preview address you did not know about.

```html
<script>
  const LIVE_HOSTS = ['www.example.com', 'shop.example.com'];
  const MEASUREMENT_ID = LIVE_HOSTS.includes(location.hostname)
    ? 'G-XXXXXXX'   // live property
    : 'G-YYYYYYY';  // test property
</script>
```

Put the choice in one place and let every tag read it. In Google Tag Manager, a [Lookup Table variable](doc:google-tag-manager/use/variables) does the same job without code. If staging also has to run a different container version, use [environments](doc:google-tag-manager/use/environments).

Do the same for every vendor, not only for analytics. A test purchase sent to an ad platform is worse than one in a report, since the platform uses purchases to decide whom to show ads to.

A second project can cost money. On Mixpanel plans billed by monthly tracked users, a person active in both projects counts once in each, so stop test traffic when you finish.[^1]

## Test modes that still count

"Test" means something different to each vendor.

| Feature | Kept out of live data? |
|---|---|
| Meta `test_event_code` | **No.** The events appear in the Test Events tool and are also used for targeting and measurement[^3] |
| GA4 Measurement Protocol validation server | Yes. It checks the format and nothing reaches reports. It does not check your API secret, so a valid result can still fail live[^4] |
| Stripe sandbox | Payments never reach the card networks,[^5] but your thank-you page knows nothing of that and still fires its tags |
| Shopify test orders | Mostly. They stay out of sales reports and payouts but may count in the conversion rate[^6] |
| Plausible on `localhost` | Yes. The script turns itself off,[^7] which also makes a correct install look broken there |

The third row applies to any payment provider. A test payment on the live site produces a real-looking purchase in analytics and in every ad platform, so have the tag check for test orders if your shop marks them.

## When you have to test on the live site

Some things exist only there: the real domain's cookies, the consent banner, the payment provider's redirect back.

1. Mark your own traffic first. In GA4, set up the [internal and developer filters](doc:google-analytics/setup/filter-traffic) and confirm they catch you.
2. Avoid busy hours, and tell whoever watches the numbers.
3. Use a cheap product and an obvious marker, such as a coupon called `QA-TEST`.
4. Note the order numbers and times.
5. Refund the order in the shop. Then check that the ad platforms and analytics were corrected too. Do not assume that a refund in the shop reaches them.

On Shopify, do not switch on store-wide test mode for this. Customers cannot place real orders while it is on. With Shopify Payments you can test a single checkout session instead.[^6]

## Copies carry live IDs with them

Restoring the live database or theme onto staging brings the live tracking IDs along, and overwrites the test ones if they are stored there. Copying staging to live does the opposite, and the live site goes dark in your reports. Choosing by hostname avoids both. If the IDs must be stored as settings, check them after every copy.

Look at the hostname report in the live property once a month. Any address there that is not yours to publish is a leak.
