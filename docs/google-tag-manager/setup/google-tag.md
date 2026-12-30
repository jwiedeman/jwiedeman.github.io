---
title: "Google tag and destination tags"
summary: "Connect a container to Google Analytics, Google Ads, Floodlight or Merchant Center, and what replaced the GA4 Configuration tag."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/12324388
    quotes:
      - "Destination tags allow you to connect a Google destination to your Google Tag Manager container and send data directly, with settings and permissions governed at the container level."
      - "Adding a destination tag will automatically send a page view event for that destination."
      - "by adding a destination tag(recommended) or reusing your existing Google tag's configuration"
      - "To override any settings for individual destinations, you can edit the destination tag parameters for that given destination."
      - "A destination is a Google measurement product account that shares configuration with, and receives data from, a Google tag or Google Tag Manager."
  - url: https://support.google.com/tagmanager/answer/9442095
    quotes:
      - "Setting Google Analytics cookies"
      - "Sending automatically collected and enhanced measurement events"
      - "Add the Google Analytics Destination (recommended)"
      - "(Alternate method) Set up the Google tag"
      - "Click Tag Configuration > Google Analytics > Google Analytics"
      - "In Tag ID, enter your Tag ID."
      - "In the Triggering section, select Initialization - All Initialization Events or Some Initialization Events."
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "October 12, 2026"
      - "This release introduces a new capability to Google Tag Manager containers to send data directly to Google measurement products."
      - "The Google tag that was loaded also had its own settings and permissions"
      - "GA4 configuration tags are now Google tags."
      - "September 5, 2023"
      - "With these upgrades, each Google tag becomes a Tag Manager container."
      - "This upgrade won't change the in-page behavior of the Google tags."
      - "meaning access to data in Tag Assistant will be managed through the container permissions you use in Google Tag Manager today"
      - "If you have an unsupported installation, you'll receive the upgrade in January 2027"
      - "all Google Tag Manager (gtm.js) container snippets will initialize on container load, regardless of any gtag('config') commands"
  - url: https://support.google.com/tagmanager/answer/17070049
    quotes:
      - "If your container ID starts with product-specific prefixes like G- or AW-, your container is limited to Google tags."
      - "switch to a GTM- ID to execute all tag types"
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "However, no changes will be made automatically, and you can choose whether to adopt the new configuration."
      - "Websites that only use Google tag will have the ability to use Tag Manager's interface-driven tagging features, debugging, and version control."
      - "Previously, Google Tag Manager loaded extra JavaScript (gtag.js) to send data to a Google destination"
      - "\"Read\" access is granted by default"
  - url: https://support.google.com/tagmanager/answer/17231523
    quotes:
      - "Don't use a Google Tag Manager (GTM) snippet container with gtag('config') commands for your non-GTM IDs"
      - "This is an unsupported implementation, and sites using them may experience unexpected changes to their tag behavior."
      - "replace the existing G-, AW-, or DC- IDs with your GTM-XXXXXX ID, on the gtm.js snippet"
      - "apply any necessary configurations within the GTM UI"
      - "Use the standard Google tag (gtag.js) snippet when you want to use gtag('config') commands to deploy Google Ads or Google Analytics"
  - url: https://developers.google.com/tag-platform/gtagjs/install
    quotes:
      - "The gtag('config') command is deprecated and no longer included in default installation snippets."
      - "Configure settings and destinations in the Google Tag Manager UI, or use gtag('set') for in-page parameters."
  - url: https://support.google.com/analytics/answer/13504892
    quotes:
      - "Session source / medium will report (not set) for sessions where the automatically collected event session_start is missing."
      - "This can happen if your Google Analytics config tag trigger isn't set to use the \"Initialization\" trigger type."
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "In Tag Manager, add the required Conversion ID"
      - "In Tag Manager, add the required Advertiser ID."
      - "It would be the ID starting with MC-."
      - "it will default to \"Initialization - All Pages\""
      - "we will automatically provision a destination tag for that destination"
      - "The settings tab lists all Google destinations to which you're sending data from your Google Tag Manager, and their associated configurations."
      - "Page view events are automatically sent and this can't be changed."
      - "By default, all event types are turned on."
      - "Specify a list of domains for cross-domain measurement."
      - "Define IP addresses whose traffic should be marked as internal."
      - "Specify domains whose traffic shouldn't be considered to be referrals."
      - "Set how long sessions can last."
      - "Change how long cookies last and how they're updated."
      - "Manage default consent settings"
      - "Allow user-provided data capabilities"
      - "If you load a Google tag in your container and use it to send data to a destination, these central settings don't apple and you will need to update its settings directly in the Google tag's configuration."
      - "You will need to be an admin on both the destination product and the Tag Manager container to set this up."
      - "The linking process will default to providing Read access to the container for users in the destination product as the option."
  - url: https://support.google.com/tagmanager/answer/7549390
    quotes:
      - "it does not also need a conversion linker tag"
  - url: https://support.google.com/tagmanager/answer/13438166
    quotes:
      - "To reuse Configuration settings, select a Google tag: Configuration settings variable from the dropdown list."
      - "Set to false to prevent the default snippet from sending a page_view event."
      - "Specifies the domain used to store the analytics cookie."
      - "Specifies the URL of a tagging server."
      - "Specifies a known identifier for a user provided by the site owner/library user."
  - url: https://support.google.com/tagmanager/answer/13438771
    quotes:
      - "To send event-level parameters with every event, use the event settings variable in a Google tag."
      - "To send event-level parameters for only select GA4 events, add the event settings variable to a GA4 Event tag."
      - "Currency of the items associated with the event"
      - "Content groups let you categorize pages and screens into custom buckets."
      - "Optional: Add Google Analytics User Properties to your event"
  - url: https://support.google.com/tagmanager/answer/16659369
    quotes:
      - "Google Tag Manager users will see a banner in their container notifying that an upgrade is available."
      - "In the migration process, you can choose and confirm which Google tags to consolidate into your Tag Manager container."
      - "you can choose and confirm which tag's settings you want to use"
      - "(Optional) Click Preview changes to see a preview of all the changes that will be made to your workspace."
      - "Click Add to workspace to consolidate all your Google tags into the Tag Manager container."
      - "roll back to a prior version if you've already published the changes to your workspace"
      - "Permissions are not versioned."
      - "Permissions can be modified at any time in the External Account Links section of the container's admin settings."
      - "Send data directly to your Google destinations without loading gtag.js"
  - url: https://www.analyticsmania.com/post/optimized-tagging-experience-in-gtm/
    quotes:
      - "If you don't want to grant that visibility, select No access."
      - "Tagging changes wait in the workspace until you publish, but an external account link takes effect immediately."
      - "you are deciding which configuration the destinations will inherit"
      - "the migration popup will not appear"
      - "A solution for that is to temporarily replace the variable with a static Measurement ID."
      - "The old Google Tag is still available under Other Google."
      - "Open Settings in the left sidebar of Google Tag Manager."
  - url: https://support.google.com/tagmanager/answer/18411054
    quotes:
      - "The checkbox appears only on web containers that were migrated from the Google tag (gtag.js) experience to Google Tag Manager"
      - "The checkbox only affects containers loaded via the legacy /gtag/js?id=... script path."
      - "Checkbox checked (Migrated default)"
      - "Destination tags using this Initialization trigger wait to fire until the webpage executes a gtag('config', '<TAG_ID>') command"
      - "you remove the gtag('config') command from your website's code, your destination tags will not fire"
      - "Before unchecking this box, copy all configuration parameters from your in-page gtag('config') commands"
      - "you can end up with duplicate page views"
      - "compare page view and conversion volumes after publishing"
      - "Values that your page sets shortly after load (for example via gtag('set', ...) or a data layer push that runs after the container) may not be available yet when the tag fires."
order: 4
---

A container needs a base tag for each Google account it sends data to, such as a GA4 data stream or a Google Ads account. For GA4 that tag sets the cookies, sends the first page view and turns on the automatic events.[^1][^2]

| Name | What it is | Use it |
|---|---|---|
| **Destination tag** (Google Analytics, Google Ads, Floodlight, Merchant Center) | Sends data straight from GTM.[^1] Added October 2026[^3] | New containers. Google recommends it[^2] |
| **Google tag** (tag type) | Loads a second script, `gtag.js`, with its own settings and permissions[^3] | Containers that already have it. New ones are still possible, under **Other Google**[^14] |
| **GA4 Configuration** | The old name. All of them became Google tags on September 5, 2023[^3] | No longer exists |

## What the 2026 merge means

Google is turning every Google tag into a Tag Manager container,[^3] so "the Google tag" and "a container" are now the same kind of thing. What you need to do depends on the site:

| Your site has | What changes | Do |
|---|---|---|
| A `GTM-` container | Nothing by itself.[^5] GTM offers to [optimize it](#move-an-existing-container) | Optional |
| Only a Google tag (`G-`, `AW-`, `DC-`, `GT-`) | It gains GTM's interface, versions and preview,[^5] limited to Google's tags.[^4] The page behaves as before[^3] | Nothing. Put a `GTM-` ID on the page if you want other tags[^4] |
| Both, for the same property | Nothing. Each sends its own page view,[^1] so page views count twice | Connect the property inside the container and remove the other snippet |
| `gtm.js` plus `gtag('config')` lines | Unsupported.[^6] The lines no longer control the container[^3] | Move their settings into GTM. If the page needs only Google's own tags, you can switch to the `gtag/js` snippet instead.[^6] Google upgrades unsupported sites in January 2027[^3] |

Settings used to be written in the page with `gtag('config')`. That command is deprecated. They now belong in GTM's interface, or in `gtag('set', ...)` for values only the page knows.[^7]

Access changes too: container permissions now decide who can see the data in Tag Assistant.[^3]

## Connect Google Analytics

1. **Tags → New → Tag Configuration → Google Analytics → Google Analytics**.[^2]
2. Enter the Tag ID, the `G-XXXXXXX` from your GA4 web data stream.
3. Under **Triggering**, choose **Initialization - All Pages**. With another trigger, GA4's `session_start` event can go missing, and the session's source then shows as `(not set)`.[^8]
4. Save, [preview](doc:google-tag-manager/use/preview), and publish.

You now have page views plus the automatic events switched on in the settings. Add others with [GA4 Event tags](doc:google-tag-manager/setup/track-events).

## Connect Google Ads, Floodlight or Merchant Center

Choose that product under **Tag Configuration** and enter its ID: conversion ID, advertiser ID, or conversion source ID (`MC-`). The default trigger is Initialization - All Pages.[^9]

If an event tag has no matching base tag in the container, GTM adds a destination tag for you.[^9] Add it yourself so that you can see and control it. With a base tag on every page you do not also need a Conversion Linker tag.[^10]

## Settings

The **Settings** page in the left menu[^14] holds the options for all destination tags at once: automatic events (all on by default), cross-domain list, internal traffic, unwanted referrals, session timeout, cookies, user-provided data, and consent.[^9] One destination can override them in its own tag.[^1]

These settings do not apply to a Google tag in the same container. A Google tag keeps its own.[^9] If a changed setting has no effect, check which of the two you edited.

## Reuse parameters

| Variable type | Holds | Attach to |
|---|---|---|
| Google Tag: Configuration Settings | How the tag behaves: `send_page_view`, `cookie_domain`, `server_container_url`, `user_id`[^11] | Base tag |
| Google Tag: Event Settings | Values sent with events: `currency`, `content_group`, user properties | Base tag (every event) or single GA4 Event tags[^12] |

## Move an existing container

GTM shows an "Optimize your Tag Manager container" banner on the Overview page. It converts Google tags into destination tags inside a workspace. Nothing changes for visitors until you publish, and you can [roll back](doc:google-tag-manager/use/publish#roll-back).[^13]

1. Open the banner. If your Google tags have different settings, choose whose to keep.[^13]
2. Check the access it grants. The wizard can link the container to each Google account, and by default gives that product's users Read access to the container.[^9] Choose **No access** if they should not see it. The link works at once, before you publish,[^14] and a rollback does not remove it.[^13] Edit it under [[fact:google-tag-manager#external_links_path]].
3. Use **Preview changes**, then **Add to workspace**.[^13]
4. Preview. Confirm one page view per page and the expected consent state.
5. Publish, and compare volumes for a few days.

If the Google tag takes its ID from a Lookup Table, the migration window does not open. Analytics Mania's way around it is to enter a fixed ID, migrate, and put the variable back before publishing.[^14]

The move is optional.[^5] The gain is one less script.[^13] The risk is that tags with different settings end up sharing one set.[^14]

### Compare the setup before and after migration

Record one known visit before moving the tags. Repeat the same actions in the draft with a test destination. Keep the consent choice and starting URL the same so you can isolate the effect of the migration.

| Check | What to compare |
|---|---|
| Initial page load | Count `page_view` events for the intended measurement ID. Check the address and title. |
| Internal navigation | For a [single-page app](doc:google-tag-manager/setup/single-page-apps), check the next screen separately from the first load. |
| Purchase | Compare the transaction ID, currency and merchandise amount with the [test order](doc:google-tag-manager/setup/ecommerce#verify-the-order-before-publishing). |
| Account links | Review linked products and access even if you roll back the published container.[^13][^14] |

## Containers that used to be a Google tag

A `G-`, `AW-`, `DC-` or `GT-` tag that became a container has an extra checkbox on its Initialization trigger, **Support gtag('config') initialization events**, which is on by default. It matters only if the page loads the container through `/gtag/js`.[^15]

- **Box on:** tags wait for the `gtag('config')` line on the page. Delete that line without clearing the box and the tags stop firing.[^15]
- **Box off:** tags fire as soon as the container loads, and parameters in the line are ignored. Copy them into GTM first. Values the page sets a moment later can come too late, and if the site also sends its own page view you will have two.[^15]
