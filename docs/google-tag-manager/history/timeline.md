---
title: "Timeline"
summary: "From launch in 2012 to the merger with the Google tag in 2026, with the dates that explain old tutorials and old containers."
status: proven
checked: 2026-12-23
recheck: 2027-02-01
sources:
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "March 4, 2014 Auto Event History Listener"
      - 'June 4, 2014 Support for new Universal Analytics "Enhanced Ecommerce" plug-in.'
      - "July 1, 2014 Launched improved Preview and Debug Mode. Launched Tag Firing Priority feature."
      - "October 15, 2014 Version 2 beta now available! Includes major revision to the user interface and new workflows."
      - "Launched API that allows you to control your accounts and containers programmatically."
      - "Container import/export is now available to all users."
      - "May 20, 2015 All new accounts are created in V2."
      - "July 16, 2015 Launched Folders."
      - "August 19, 2015 Tag sequencing launched."
      - "November 23, 2015 Launched Environments"
      - "January 21, 2016 Launched automated malware detection."
      - "May 18, 2016 Launched New Version of Google Tag Manager for Mobile Apps - Tag Manager for mobile is now integrated with Firebase."
      - "August 29, 2016 Workspaces launched."
      - 'New access level, "Edit", introduced to allow users to work on tagging without being able to create versions or publish.'
      - "JavaScript snippet should now be implemented in the <head>."
      - "New container type for AMP pages."
      - "March 30, 2017 Tag Manager API version 2 launched."
      - "Workspace approvals now available for Tag Manager 360 customers."
      - "September 12, 2017 Launched YouTube Video trigger and video variables."
      - "October 10, 2017 Launched Conversion Linker tag"
      - "October 17, 2017 Launched Element Visibility and Scroll Depth triggers."
      - "March 16, 2018 Launched zones."
      - "March 26, 2019 Launched trigger groups. Users added to an account will receive an invitation to join the account."
      - "May 23, 2019 Launched custom templates."
      - "October 2, 2019 Launched the Google Tag Manager Community Template Gallery"
      - "June 30, 2020 Server-side Google Tag Manager"
      - "August 4, 2020 Consent mode (beta)"
      - "We've added a guide on how to set up server-side tagging with Cloud Run"
      - "June 7, 2023 Tag Manager server containers now include a new feature called Transformations"
      - "GA4 configuration tags are now Google tags."
      - "June 27, 2024 With this update, we've added a new Tag Diagnostics tool"
      - "Starting on July 15, 2024, Google Tag and Google Tag Manager will no longer support Microsoft Internet Explorer."
      - "Starting April 10, 2025 containers with Google Ads and Floodlight tags will automatically load a Google tag first, before sending events."
      - "May 8, 2025 First-party mode is now Google tag gateway for advertisers"
      - "Google Tag Manager now includes three new built-in variables in the Utilities category: Client ID, Session ID, and Session Number."
      - "July 1, 2026 Improved Google Tag Manager Overview"
      - "Containers loaded with a GTM-XXXX ID won't be restricted, while product-specific ID types like G-XXXX or AW-XXXX will only permit tags and variables provided by Google."
      - "September 17, 2026 Suggested version summary This release updates the Tag Manager submit page with an AI-suggested version summary."
      - "all Google Tag Manager (gtm.js) container snippets will initialize on container load, regardless of any gtag('config') commands"
      - "October 12, 2026 Optimizing Google Tag Manager containers This release introduces a new capability to Google Tag Manager containers to send data directly to Google measurement products."
      - 'Web measurement tags that subscribe to "page view on history change" events will be updated to record page views when a page is restored from the browser back/forward cache'
      - "November 17, 2026 Google tag and Google Tag Manager unification"
      - "With these upgrades, each Google tag becomes a Tag Manager container."
      - "If you have an unsupported installation, you'll receive the upgrade in January 2027"
      - "December 8, 2026 Geographic variables for web containers"
      - "Previously, Google Tag Manager loaded extra javascript (gtag.js) to send data to a Google destination"
      - "With this change, all new deployment snippets will be the same."
  - url: https://analytics.googleblog.com/2012/10/google-tag-manager.html
    quotes:
      - "October 1, 2012"
      - "today, we're announcing our first release of Google Tag Manager"
      - "Google Tag Manager is a free tool"
      - "without bugging the IT folks or rewriting site code"
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "The current version of Google Tag Manager was released in October 2014."
      - "We moved away from the programming-centric concepts of Macros and Rules to the more tactile variables and triggers."
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Starting July 1, 2023: Standard Universal Analytics properties stopped processing hits"
      - "received a one-time processing extension ending on July 1, 2024"
  - url: https://developers.google.com/tag-platform/gtagjs
    quotes:
      - "The gtag('config') command is deprecated and no longer included in default installation snippets."
      - "Existing snippets containing gtag('config') will continue to work for backward compatibility."
  - url: https://support.google.com/tagmanager/answer/14847097
    quotes:
      - "The previous version of the code snippet had two parts and looked differently."
      - "you do not need to retag your website and your Google Tag Manager container will continue to work as is"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/app-engine-setup
    quotes:
      - "The recommended deployment option is Cloud Run."
  - url: https://ppc.land/unsupported-google-tag-installs-get-the-tag-manager-upgrade-in-january-2027/
    quotes:
      - "Google first set out the plan on May 20, 2026"
---

Use this to judge old advice. If a tutorial mentions something on the left, the date on the right is when it went out of date.

| A tutorial says | Superseded |
|---|---|
| Rules and macros | October 2014 to May 2015, when version 2 called them triggers and variables[^3][^1] |
| Put the snippet after `<body>` | September 2016[^1] |
| Universal Analytics tag, `ga()` | July 2023, or July 2024 for paying 360 customers[^4] |
| GA4 Configuration tag | September 5, 2023[^1] |
| `gtag('config', ...)` in the page | Deprecated in 2026. Existing Google tag snippets keep working,[^5] but `gtm.js` no longer waits for the command[^1] |
| Head snippet plus `<noscript>` in the body | 2026. Existing two-part installations keep working[^6] |

## Events

Dates without a marker of their own come from Google's release notes.[^1]

| Date | What happened |
|---|---|
| Oct 1, 2012 | Google announces Tag Manager, free[^2] |
| Mar 4, 2014 | History listener, for sites that change screens without loading pages |
| Jun-Jul 2014 | Enhanced ecommerce support; tag priority; better preview |
| Oct 15, 2014 | Version 2 beta with a new interface; the API; container import and export for everyone |
| May 20, 2015 | New accounts are created in version 2 |
| Jul-Aug 2015 | Folders; tag sequencing |
| Nov 23, 2015 | Environments |
| Jan 21, 2016 | Automatic malware scanning |
| May 18, 2016 | App containers move to Firebase |
| Aug 29, 2016 | Workspaces, and the Edit permission |
| Sep 28, 2016 | Main snippet moves to `<head>` |
| Oct 24, 2016 | AMP containers |
| Mar 30, 2017 | API version 2 |
| Apr 26, 2017 | Approvals for Tag Manager 360 |
| Sep-Oct 2017 | YouTube, scroll depth and visibility triggers; Conversion Linker |
| Mar 16, 2018 | Zones for Tag Manager 360 |
| Mar 26, 2019 | Trigger groups; new users get an invitation |
| May 23, 2019 | Custom templates |
| Oct 2, 2019 | Community Template Gallery |
| Jun 30, 2020 | Server-side tagging |
| Aug 4, 2020 | Consent mode (beta) |
| Nov 7, 2022 | Guide for hosting on Cloud Run, which Google now recommends over App Engine[^7] |
| Jun 7, 2023 | Transformations in server containers |
| Sep 5, 2023 | GA4 Configuration tags become Google tags |
| Jun 27, 2024 | Tag Diagnostics |
| Jul 15, 2024 | Internet Explorer no longer supported |
| Apr 10, 2025 | Containers with Google Ads or Floodlight tags load a Google tag automatically |
| May 8, 2025 | First-party mode renamed Google tag gateway for advertisers |
| Dec 11, 2025 | Built-in variables for the Google Analytics client ID, session ID and session number |
| May 20, 2026 | Google sets out the merger of the Google tag and Tag Manager, as reported by PPC Land[^8] |
| Jul 1, 2026 | Simpler Overview page |
| Jul 9, 2026 | The ID prefix, not the script path, decides which tags may run |
| Sep 17, 2026 | AI-suggested version names and descriptions |
| Oct 8, 2026 | `gtm.js` stops waiting for `gtag('config')` |
| Oct 12, 2026 | Containers can send data straight to Google products, with central settings |
| Nov 9, 2026 | Google says tags that count history changes will also count pages restored from the back/forward cache |
| Nov 17, 2026 | Release note: each Google tag becomes a Tag Manager container |
| Dec 8, 2026 | Country and region variables |

Announced for January 2027: the November change reaches sites with unsupported installations.[^1]

## Why it matters

Three checks help when following an older installation guide.

1. **Which script loads?** Compare the page with the [current and older snippets](doc:google-tag-manager/setup/install#the-older-snippet). An instruction to edit a `gtag('config')` line assumes the page has one.[^5]
2. **Which ID is in the script URL?** Check [the ID prefix](doc:google-tag-manager/setup/install#which-id-goes-in-the-snippet) before assuming a `gtm.js` request came from a full web container.[^1]
3. **Who sends the initial page view?** Before adding a second tag, check the [initialization setting](doc:google-tag-manager/setup/google-tag#containers-that-used-to-be-a-google-tag) and inspect one page load in Preview.

GTM was launched so that marketers could add tags without asking developers to change the site.[^2] Google also had a tag of its own, `gtag.js`, and until October 2026 GTM had to load that second script to send data to Google's products.[^1] The 2026 changes [merge the two](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means): one kind of snippet, with the ID prefix deciding what may run.[^1] Check the date on anything you follow.
