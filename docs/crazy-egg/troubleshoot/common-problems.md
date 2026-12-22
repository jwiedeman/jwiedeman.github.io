---
title: Common problems
summary: Why Crazy Egg reports stay empty or stop, why recordings will not play or have holes in them, and why its traffic numbers differ from Google Analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/how-to-check-that-crazy-egg-is-installed/
    quotes:
      - "Search for script.crazyegg.com/pages/scripts/."
      - "ensure the GTM container is on this page"
      - "Accept your cookie banner and search again."
      - "If you use a cache plugin, clear your cache plugin and search again."
  - url: https://support.crazyegg.com/knowledge-base/troubleshooting-cache-script/
    quotes:
      - "in the Excluded JavaScript Files, add script.crazyegg.com"
  - url: https://support.crazyegg.com/knowledge-base/troubleshooting-content-security-policy-csp/
    quotes:
      - "doesn’t explicitly permit access to CrazyEgg"
  - url: https://support.crazyegg.com/knowledge-base/setting-the-duration-of-your-snapshot/
    quotes:
      - "Newly created Heatmaps will automatically stop when either of the two conditions is met."
      - "60 days from the start date or 25,000 visits"
  - url: https://www.crazyegg.com/pricing
    quotes:
      - "When you hit your monthly tracking limits, data collection pauses and automatically resumes on the 1st of the following month."
  - url: https://support.crazyegg.com/knowledge-base/troubleshooting-duplicate-tracking-script-installed/
    quotes:
      - "only one account can track the data"
      - "Depending on which script is triggered, you will experience an unintended sampling of visits."
  - url: https://support.crazyegg.com/knowledge-base/track-by-name-for-video-recordings/
    quotes:
      - "Ensure the trigger runs after Crazy Egg initializes and after the relevant route or user action completes."
  - url: https://support.crazyegg.com/knowledge-base/qa-my-recordings-are-showing-a-playback-blocked-message/
    quotes:
      - "Your firewall is blocking our proxy. Please contact our support team for the list of IPs to whitelist"
      - "Whitelisting *.crazyegg.com, crazyeggvcr.com, crazyeggeditor.com, and *crazyegg.com will resolve the issue."
      - "Your browser does not support service workers."
      - "Disabling once you visit the page is not enough."
  - url: https://support.crazyegg.com/knowledge-base/firefox-browser-privacy/
    quotes:
      - "If “Strict” is selected, it may cause issues with Recordings on the Firefox browser."
  - url: https://support.crazyegg.com/knowledge-base/brave-browser-shield/
    quotes:
      - "you may experience some problems accessing recordings or other features such as Snapshots"
  - url: https://support.crazyegg.com/knowledge-base/crazy-eggs-use-of-bots/
    quotes:
      - "To build the Heatmap report (a heatmap visualization of user interaction), the bot takes a screenshot of the whole website."
      - "the bot caches website assets (like images and stylesheets)"
      - "Go to options along the left-hand side and choose Advanced Tracking. From here, enable the User Agent setting"
  - url: https://support.crazyegg.com/knowledge-base/iframes-and-widgets-not-showing-up/
    quotes:
      - "we are prevented from loading an iFrame in a Recording that hosts a page in another domain"
      - "We use indirect methods to track the first click into the frame."
      - "Install the Crazy Egg script from your account inside the iframe."
      - "Contact our support team by providing the root domain."
  - url: https://support.crazyegg.com/knowledge-base/web-analytics-crazy-egg-vs-ga4/
    quotes:
      - "Crazy Egg samples Web Analytics data when traffic exceeds the 1,000 sessions/day target."
      - "Crazy Egg does not model declined-consent traffic."
      - "GA4 estimates sessions and conversions for users who did not grant consent."
order: 1
---

## Reports or recordings stay empty

Search the page in developer tools for `script.crazyegg.com/pages/scripts/`.[^1] That splits the causes in two.

**The script is not there**

| Cause | Fix |
|---|---|
| A cookie banner holds it back | Accept the banner and look again[^1] |
| The Google Tag Manager tag is in another container, or not published | Compare the `GTM-` ID on the page with the container you edited[^1] |
| A cache serves the old page | Clear it.[^1] In WP Rocket, add `script.crazyegg.com` to **Excluded JavaScript Files**[^2] |

**The script is there**

| Cause | Fix |
|---|---|
| Recordings are off for that domain | Open [[fact:crazy-egg#recordings_settings_path]] → **Settings** |
| A Content Security Policy blocks it[^3] | Look for policy errors in the console and [add Crazy Egg's hosts](doc:crazy-egg/setup/install#content-security-policy) |
| Recordings start from JavaScript, but the call runs too early | Run it after Crazy Egg has started and after the route or action has finished[^7] |
| Your own browser sends Do Not Track | Test in another browser; [the script obeys the signal](doc:crazy-egg/setup/consent#opt-out-and-do-not-track) |

## A report worked and then stopped

Two limits end collection without any fault. A heatmap report stops after 60 days or 25,000 visits by default.[^4] And when a monthly allowance is used up, collection pauses until the 1st.[^5] To make recordings last, lower the [sampling rate](doc:crazy-egg/setup/recordings#sampling).

If counts are only too low, look for another account's Crazy Egg script on the page. Only one account records a given visit, so each sees part of the traffic.[^6]

## "Playback Blocked" or a blank recording

The cause is usually on the computer or network of the person watching. Try another computer on another network. If it plays there, the cause is one of these:[^8]

- **An ad blocker.** Allow `*.crazyegg.com`, `crazyeggvcr.com` and `crazyeggeditor.com`. Turning the blocker off after the page has opened may not be enough, so use a browser without it. Brave's Shield[^10] and Firefox's Strict setting[^9] cause the same trouble.
- **A firewall.** Ask Crazy Egg support for the addresses to allow.
- **Service workers turned off**, usually by company policy. Ask your IT department.

## Screenshots or styles are missing

Crazy Egg sends a bot to photograph pages for heatmap reports, to save images and stylesheets for recordings, to load pages in the A/B test editor and to check the installation. If your firewall or bot protection turns it away, these are what break. Turn on the **User Agent** setting under **Options → Advanced Tracking** and allow that agent on your side.[^11]

## A chat widget or embedded form is missing from recordings

Browsers do not let Crazy Egg load a frame from another domain in a recording. At most you see the first click into it. If you control the page inside the frame, install your Crazy Egg script there too and send support its root domain.[^12]

## Sensitive text shows in a replay

Text printed on the page is not masked by default. [Mask the element or skip the page](doc:crazy-egg/setup/masking), then [delete](doc:crazy-egg/admin/delete-data) the recordings already made.

## Traffic does not match Google Analytics

Above about 1,000 sessions a day, Crazy Egg's Web Analytics is sampled. GA4 can also add estimated sessions for visitors who refused consent, and Crazy Egg does not.[^13] Use Web Analytics for proportions, not for totals.
