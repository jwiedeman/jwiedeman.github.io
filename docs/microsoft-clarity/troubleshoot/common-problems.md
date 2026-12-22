---
title: Common problems
summary: Why Clarity shows no data, one-page sessions, unstyled recordings, blank areas or another site's data, with the cause and fix for each.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-installation
    quotes:
      - "Directly copy the tracking code onto your page. Avoid using text editors before pasting it on your page."
      - "Why am I unable to POST any requests to https://www.clarity.ms/collect?"
      - "Why do I see a different page's data in my project?"
      - "Select Setup -> Installation methods -> Install manually. Copy the Clarity code."
      - "Compare the script to the script on your website's <head> section. Make sure to check the src."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-csp
    quotes:
      - "Open your browser's developer console and look for errors."
      - "default-src 'self' https://*.clarity.ms https://c.bing.com 'unsafe-inline';"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
    quotes:
      - "Verify that you're signing in with the same authentication provider for your project."
      - "Try visiting your page and wait for 30 minutes."
      - "Ensure your email ID is in the list of team members."
      - "Even with the right email, using a different authenticator doesn't allow you to sign in successfully."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/ip-exclusion
    quotes:
      - "Data from this session isn't being collected by Microsoft Clarity due to your configured project settings."
  - url: https://unpkg.com/clarity-js@0.8.78/src/core/index.ts
    quotes:
      - "(!globalPrivacyControlSet || (config && config.diagnostics))"
  - url: https://www.clarity.ms/tag/3t0wlogvdz
    quotes:
      - 'if(a[c].v||a[c].t)return a[c]("event",c,"dup."+i.projectId)'
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "It takes a few hours to view data in the dashboard."
      - "Design changes might cause the Clarity script to be removed."
      - "Clarity consent signal enforcement is updated for websites using Clarity in select markets in the EEA, UK, and Switzerland"
      - "Clarity can't render inside third-party 'iFrame' or 'canvas' elements"
      - "While the user is inactive on your page, Clarity doesn't capture changes for continuously changing elements such as images, videos, etc."
      - "you might occasionally see sessions that resemble bot behavior slip through"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup
    quotes:
      - "If this setting is turned off, you need to pass the consent. Recordings aren't linked together into multi-page sessions."
      - "By default, Clarity detects bot traffic and excludes it from total session count and analytics."
  - url: https://learn.microsoft.com/en-us/clarity/session-recordings/troubleshooting-recordings
    quotes:
      - "Stylesheets and fonts are constantly being cached by Clarity as your playback data is received."
      - "Your styling resource exists in a nonpublic environment (production servers, localhost, intranet, and so on)."
      - "Your site blocks access to Clarity (restricted IPs by geolocation, domain/referrer, and so on)."
      - 'Allow requests that contain the header "User-Agent" : "Clarity-Bot"'
      - "Your site uses a temporary stylesheet or font."
      - "Your styling resource is of the incorrect type."
      - "When viewing Heatmaps through recordings, Clarity also adds two implicit filters:"
      - "Make sure to remove or adjust your filters and view the heat maps."
order: 1
---

## Dashboard is empty

| What you find | Cause and fix |
|---|---|
| No `/collect` requests to `clarity.ms` in the Network tab[^1] | The tag is missing or was altered by a text editor on the way. Copy it again from **Settings → Setup** |
| CSP errors in the console[^2] | Allow `https://*.clarity.ms` and `https://c.bing.com`, as in [Install](doc:microsoft-clarity/setup/install#3-content-security-policy) |
| Console says data from this session is not being collected[^4] | Your IP address is blocked in the project. Test from another network |
| Nothing is recorded in one browser only | It may send Global Privacy Control. Clarity's library does not start when that is on.[^5] Test in another browser |
| The page also carries another project's Clarity tag | Only the first to load records.[^6] Remove the one you do not want |
| Signed in with a different provider than usual[^3] | Sign in the original way |
| No visitors yet | Visit the site and wait 30 minutes;[^3] a new project's dashboard can take a few hours[^7] |
| The site was redesigned | On Shopify, a design change can remove the tag.[^7] On any platform, check that the new template still has it |

## Every page view is a separate session

Visitors in [[fact:microsoft-clarity#consent_regions]] have not given consent, or your site never tells Clarity they did.[^7] Without a signal Clarity [runs without cookies](doc:microsoft-clarity/setup/consent#what-happens-without-consent). [Send the signal](doc:microsoft-clarity/setup/consent#send-the-signal) after the visitor accepts. If it happens to visitors everywhere, check that **Cookies** is on in **Settings → Setup**.[^8]

## Another site's data appears

The tag on the page belongs to a different project. Compare the ID in the `src` of the tag on your page with the code in **Settings → Setup → Install manually**, and replace it if they differ.[^1]

## Recordings have no styling

Clarity fetches and caches your CSS and fonts separately from the recording. It cannot use files that are on `localhost` or an intranet, that are blocked by country, IP or referrer, that are temporary, or that are served with the wrong content type. Make the files public, and allow requests whose `User-Agent` is `Clarity-Bot`.[^9] A firewall or bot-blocking rule is a likely cause when the site looks fine to you.

## Blank or grey areas

Third-party iframes and `<canvas>` are not captured. Images and video turn grey while the visitor is idle and recover when they act again.[^7]

## Heatmap from a recording shows no clicks

Opening a heatmap from a recording adds two hidden filters: that recording's URL and device type. Remove them to see all clicks.[^9]

## Bot-like sessions despite bot detection

Bot detection is on by default,[^8] but Microsoft says some bots slip through.[^7] Filter by country or device to spot them, and leave them out with a segment.

## Team member cannot see the project

Check that they are listed in [[fact:microsoft-clarity#team_path]] and that they sign in with the provider they signed up with.[^3] They also have to [accept the invitation](doc:microsoft-clarity/admin/add-users) first.
