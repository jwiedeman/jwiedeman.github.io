---
title: Microsoft Clarity
summary: Microsoft's free tool for session recordings, heatmaps and a behavior dashboard on websites and mobile apps; there is no paid plan, and Microsoft collects and uses the data too.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "Clarity is a free service forever. You never encounter traffic limits or are compelled to upgrade to a paid version."
      - "Clarity session recordings aren't video streams of users interacting with your site."
      - "Clarity records all the page information a user sees (the DOM content) and the actions they take as they browse your site."
      - "Clarity captures clicks on first-party iFrames"
      - "operates as a data controller in accordance with applicable privacy requirements"
      - "Microsoft/Clarity has access to the data."
      - "You can't delete data without deleting the project."
      - "No sampling (that is, tracking only a portion of your site's traffic)."
      - "Heatmaps use data that Clarity already collects."
      - "Rage clicks occur when a user repeatedly clicks in a clustered area within a short period."
      - "Quick backs occur when a user goes to a new page and quickly returns to the previous one."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data
    quotes:
      - "Interaction events: click, scroll, mouse move, window resize, selection, input, and so on."
      - "Diagnostic events: script and image errors, logs, performance events, and so on."
      - "Contains information about the DOM and mutation events."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
    quotes:
      - "Input fields are masked in all masking modes, and this behavior can't be customized."
      - "Drop-down menus are also masked in all masking modes."
      - "The default mode is Balanced."
      - "Balanced: Masks content Clarity identifies as sensitive, including numbers and email addresses."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup
    quotes:
      - "Clarity can't capture what's inside your website's Canvas or third-party iFrame elements"
      - "Each website you add to your Clarity account has its unique tracking code to install."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/privacy-disclosure
    quotes:
      - "By using our site, you agree that we and Microsoft can collect and use this data."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
    quotes:
      - "These cookies are used for advertising, site analytics, and other operational purposes."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management
    quotes:
      - "Clarity shares data with Microsoft Ads to improve retargeting, conversions, and campaign effectiveness."
      - "Clarity does not place cookies in the EEA, UK, or Switzerland unless valid consent is received."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
    quotes:
      - "Playback data is retained for 30 days. Labeled or favorited sessions are retained for 9 months. Heatmaps data is retained for 9 months."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
    quotes:
      - "Clarity keeps up to 100,000 session recordings per project per day."
      - "Clarity starts sampling the recordings it keeps"
      - "custom tags, you can apply arbitrary tags to your Clarity session"
      - "call the event API with the action you'd like to track"
      - "informational data values about site visitors that your client-side code sends to Clarity over its Identify API"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent
    quotes:
      - "Each pageview creates a new session."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/about-clarity
    quotes:
      - "Clarity shouldn't be used on websites or apps that target users under 18 years of age."
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview
    quotes:
      - "reconstruct user sessions by capturing low-level drawing commands"
  - url: https://github.com/microsoft/clarity
    quotes:
      - "It's the same code that powers Microsoft's hosted behavioral analytics solution"
      - "Code of conduct Contributing MIT license"
---

Microsoft Clarity records what visitors do on a website or in an app. It shows this as session recordings, as heatmaps of clicks and scrolling, and as a dashboard of signals such as rage clicks, dead clicks and quick backs. It is free, with no paid version and no traffic limit.[^1]

## How it works

1. You create a **project** for each site. Each has its own ID and [tracking code](doc:microsoft-clarity/setup/install).[^4]
2. The tag records the page's structure, every change to it, and the visitor's interactions, and sends them to Clarity.[^2]
3. Clarity's player rebuilds the session from that data; a recording is not a video. Heatmaps are computed from the same data.[^1]
4. Apps use a separate [mobile SDK](doc:microsoft-clarity/setup/mobile-apps) that captures drawing commands instead of page structure.[^12]

The browser code is the open-source library Microsoft publishes on GitHub under the MIT license, so you can read what it collects.[^13]

## What it captures

| Captured | Not captured |
|---|---|
| Page structure and changes, clicks, scrolls, mouse movement, resizes, text selection[^2] | Text typed into inputs and drop-down choices, in every masking mode[^3] |
| Script and image errors, performance events[^2] | Anything inside third-party iframes and `<canvas>`[^4] |
| Events, tags and IDs you send with the [browser API](doc:microsoft-clarity/reference/apis)[^9] | Numbers and email addresses in page text, under the default masking mode,[^3] with [some gaps](doc:microsoft-clarity/setup/masking#choose-a-mode) |

## What it costs you instead of money

- **Microsoft uses the data too.** Clarity's FAQ says it operates as a data controller and that Microsoft has access to the data.[^1] The notice Microsoft suggests for your site tells visitors that "we and Microsoft can collect and use this data".[^5] Clarity sets the Microsoft cookie `MUID`, used for advertising among other things,[^6] and shares data with Microsoft's ad business when ad consent is granted.[^7]
- **Short history.** Recordings are kept [[fact:microsoft-clarity#playback_retention]]. Heatmap data, and recordings you label or favorite, are kept [[fact:microsoft-clarity#long_retention]].[^8]
- **Recordings are sampled on busy sites.** The limit is [[fact:microsoft-clarity#recordings_per_day]], and Clarity samples above it,[^9] although its FAQ also promises "no sampling".[^1] See [Limits](doc:microsoft-clarity/reference/limits).
- **No per-person deletion.** You can only [delete the whole project](doc:microsoft-clarity/admin/delete-data).[^1]
- **European visits need a consent signal.** For visitors in [[fact:microsoft-clarity#consent_regions]], Clarity sets no cookies without one,[^7] and every page view becomes its own session.[^10] See [Cookies and consent](doc:microsoft-clarity/setup/consent).

## When to use something else

- **The site or app is aimed at people under 18.** Microsoft says Clarity should not be used there.[^11]
- **You need every recording for longer than a month**, or the ability to delete one person's data.
- **You cannot let a vendor act as controller of visitor data.**
- **You need exact order counts.** Clarity [guesses at purchases](doc:microsoft-clarity/setup/track-events) from behavior on the page.

Start with [installing the tag](doc:microsoft-clarity/setup/install), then check [masking](doc:microsoft-clarity/setup/masking).
