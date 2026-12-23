---
title: 'Google Analytics on WordPress'
summary: 'What Site Kit by Google tracks on a WordPress site, whom it leaves out, and how it ends up counting things twice.'
status: proven
checked: 2026-12-22
sources:
  - url: https://sitekit.withgoogle.com/documentation/supported-services/analytics/
    quotes:
      - 'Site Kit > Settings > Connect More Services > Analytics > Set up Analytics'
      - 'By default, logged-in users are excluded from Analytics tracking.'
      - 'To edit Analytics settings, go to Site Kit > Settings > Connected Services > Analytics > Edit.'
      - 'This setting lets you enable/disable plugin conversion tracking.'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Modules/Analytics_4/Tracking_Exclusions.php
    quotes:
      - 'in_array( ''contentCreators'', $settings[''trackingDisabled''], true ) && current_user_can( ''edit_posts'' )'
      - 'apply_filters( ''googlesitekit_allow_tracking_disabled'', $settings[''useSnippet''] )'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Tracking_Settings.php
    quotes:
      - '''enabled'' => false,'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Tracking.php
    quotes:
      - 'Contact_Form_7::CONVERSION_EVENT_PROVIDER_SLUG => Contact_Form_7::class,'
      - 'Content_Events::CONVERSION_EVENT_PROVIDER_SLUG => Content_Events::class,'
      - 'Easy_Digital_Downloads::CONVERSION_EVENT_PROVIDER_SLUG => Easy_Digital_Downloads::class,'
      - 'Ninja_Forms::CONVERSION_EVENT_PROVIDER_SLUG => Ninja_Forms::class,'
      - 'Mailchimp::CONVERSION_EVENT_PROVIDER_SLUG => Mailchimp::class,'
      - 'OptinMonster::CONVERSION_EVENT_PROVIDER_SLUG => OptinMonster::class,'
      - 'PopupMaker::CONVERSION_EVENT_PROVIDER_SLUG => PopupMaker::class,'
      - 'WPForms::CONVERSION_EVENT_PROVIDER_SLUG => WPForms::class,'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/WooCommerce.php
    quotes:
      - '$event_names = array( ''add_to_cart'', ''purchase'' );'
      - 'class_exists( ''WC_Google_Analytics_Integration'' )'
      - 'to exclude events already handled by the Google Analytics'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/Easy_Digital_Downloads.php
    quotes:
      - 'return array( ''add_to_cart'', ''purchase'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/Contact_Form_7.php
    quotes:
      - 'return array( ''contact'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/WPForms.php
    quotes:
      - 'return array( ''submit_lead_form'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/assets/js/event-providers/content-events/link-clicks.ts
    quotes:
      - 'gtagEvent?.( ''contact_link_click'', {'
      - 'gtagEvent?.( ''outbound_link_click'', {'
  - url: https://sitekit.withgoogle.com/documentation/supported-services/tag-manager/
    quotes:
      - 'the tags on those triggers can fire twice for one action'
      - 'if your container includes a Google tag for the same Analytics property that Site Kit is connected to, some page views may be counted twice'
      - 'Analytics DebugView with Tag Assistant can report events twice even when real visitors send them once'
      - 'can result in missing custom dimensions added by Site Kit if the Site Kit gtag is disabled'
  - url: https://sitekit.withgoogle.com/documentation/advanced/manage-site-kit-placed-code/
    quotes:
      - 'When setting up Site Kit and additional services, if Site Kit detects existing code for the service'
      - 'data is tracked to both properties'
      - 'you can still use Site Kit to view dashboard metrics'
      - 'Events are not duplicated if Site Kit''s Analytics and Tag Manager modules insert a code snippet that is linked to the same Analytics data stream.'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/Ninja_Forms.php
    quotes:
      - 'return array( ''submit_lead_form'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/Mailchimp.php
    quotes:
      - 'return array( ''submit_lead_form'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/OptinMonster.php
    quotes:
      - 'return array( ''submit_lead_form'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Conversion_Tracking/Conversion_Event_Providers/PopupMaker.php
    quotes:
      - 'return array( ''submit_lead_form'' );'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Modules/Analytics_4.php
    quotes:
      - 'window["ga-disable-%s"] = true;'
      - 'This script opts out of all Google Analytics tracking, for all measurement IDs, regardless of implementation.'
---

**Site Kit** is Google's own free plugin. It places the Google tag and shows reports inside WordPress. To connect it, go to **Site Kit > Settings > Connect More Services > Analytics > Set up Analytics**.[^1] Details below were read from the code of version 1.194.0.

## What it leaves out

**Logged-in users are excluded by default.**[^1] That is right for a blog, where only staff log in. On a membership site, a course site or a shop with accounts, it removes your best customers from the data. Change it in **Site Kit > Settings > Connected Services > Analytics > Edit**.[^1] You can exclude only people who can write posts instead.[^2]

This is also why you see nothing when you test your own site. The tag is still in the page source, next to a script that sets `ga-disable-` for your measurement ID. That switch also silences a Tag Manager tag for the same ID.[^16] Test logged out.

## Events it sends

**Plugin conversion tracking** is a switch in the Analytics settings.[^1] It starts from a default of off,[^3] so check it before you expect events. When it is on, Site Kit covers these plugins:[^4]

| Type | Plugins | Events |
|---|---|---|
| Shops | WooCommerce,[^5] Easy Digital Downloads [^6] | `add_to_cart`, `purchase` |
| Contact form | Contact Form 7 | `contact` [^7] |
| Lead forms and popups | WPForms, Ninja Forms, Mailchimp for WordPress, OptinMonster, Popup Maker | `submit_lead_form` [^8][^12][^13][^14][^15] |

The same switch also turns on events that need no other plugin, among them `outbound_link_click` and `contact_link_click`.[^9] If Tag Manager already tracks those clicks, keep only one of the two.

Two gaps matter:

- **There is no full shop funnel.** Product views, checkout start, shipping and payment steps are not in the list. If you need them, use a [WooCommerce-specific integration](doc:woocommerce/with/google-analytics). Site Kit checks for Google's WooCommerce analytics extension and leaves out events that it already sends.[^5]
- **Lead events use Site Kit's own names**, not GA4's recommended `generate_lead`. Mark the name you actually receive as a key event.

## Where double counting comes from

Google's own guide warns about the first two.[^10] The third is what it says happens when an existing tag belongs to another property.[^11]

| Combination | Result |
|---|---|
| Site Kit, and a Google tag for the same property in Tag Manager | Some page views can be counted twice |
| Conversion tracking on, and Tag Manager triggers for the same events | Ads and Meta tags on those triggers can fire twice for one sale |
| Site Kit, and a tag for another property in the theme or a plugin | Data goes to both properties |

On the first row Google contradicts itself. Its page on existing code says events are not duplicated when both Site Kit modules point to the same data stream.[^11] Check your own site in the Network panel.

Pick one owner for each event. To keep events in Tag Manager, turn off plugin conversion tracking in the Analytics settings. Tag Assistant can show events twice even when real visitors send them once,[^10] so confirm in the Network panel before you remove anything.

Site Kit looks for an existing tag while you set up a service.[^11] Do not count on a warning about a tag that someone adds later.

## If you turn the snippet off

You can switch off Site Kit's Analytics code while the reports keep working.[^11] Use that when Tag Manager owns the tag. You then lose the custom dimensions that Site Kit adds through its own tag,[^10] and the exclusion stops applying,[^2] so logged-in users are counted again.
