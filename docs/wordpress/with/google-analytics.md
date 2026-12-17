---
title: Google Analytics on WordPress
summary: What Site Kit by Google tracks on a WordPress site, whom it leaves out, and how it ends up counting things twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://sitekit.withgoogle.com/documentation/supported-services/analytics/
  - https://sitekit.withgoogle.com/documentation/supported-services/tag-manager/
  - https://sitekit.withgoogle.com/documentation/features/plugin-conversion-tracking/
  - https://sitekit.withgoogle.com/documentation/advanced/manage-site-kit-placed-code/
  - https://github.com/google/site-kit-wp
---

**Site Kit** is Google's own free plugin. It places the Google tag and shows reports inside WordPress. To connect it, go to **Site Kit → Settings → Connect More Services → Analytics**.

## What it leaves out

**Logged-in users are excluded by default.** That is right for a blog, where only staff log in. On a membership site, a course site or a shop with accounts, it removes your best customers from the data. Change it in **Site Kit → Settings → Connected Services → Analytics → Edit**. You can exclude only people who can write posts instead.

This is also why you see nothing when you test your own site. Test logged out.

## Events it sends

With plugin conversion tracking on, Site Kit sends events for these plugins:

| Type | Plugins | Events |
|---|---|---|
| Shops | WooCommerce, Easy Digital Downloads | `add_to_cart`, `purchase` |
| Contact forms | Contact Form 7 | `contact` |
| Lead forms and popups | WPForms, Ninja Forms, Mailchimp for WordPress, OptinMonster, Popup Maker | `submit_lead_form` |

Two gaps matter:

- **There is no full shop funnel.** Product views, checkout start, shipping and payment steps are not in the list. If you need them, use a WooCommerce-specific integration. Site Kit checks for Google's WooCommerce analytics extension and leaves out events that it already sends.
- **Lead events use Site Kit's own names**, not GA4's recommended `generate_lead`. Mark the name you actually receive as a key event.

## Where double counting comes from

| Combination | Result |
|---|---|
| Site Kit and a Google tag for the same property in Tag Manager | Some page views can be counted twice |
| Conversion tracking on, and Tag Manager triggers for the same events | Ads and Meta tags on those triggers can fire twice for one sale |
| Site Kit and a tag in the theme or another plugin | Duplicate page views, or data sent to a second property |

Pick one owner for each event. To keep events in Tag Manager, turn off plugin conversion tracking in the Analytics settings. Tag Assistant can show events twice even when real visitors send them once, so confirm in the Network panel before you remove anything.

Site Kit warns about an existing tag only when it finds one during setup. A tag added later gets no warning.

## If you turn the snippet off

**Let Site Kit place code on your site** can be off while the reports keep working. Use that when Tag Manager owns the tag. You then lose the custom dimensions and the exclusions that Site Kit adds through its own tag, so logged-in users are counted again.
