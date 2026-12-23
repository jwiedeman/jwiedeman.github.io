---
title: Common problems
summary: Woopra faults by symptom, from no data and split or merged profiles to wrong locations, triggers that do not run and numbers that differ from Google Analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/reference/intro-http-tracking
    quotes:
      - "If there is no project in the request, or the project does not exist"
      - "If the visitor is excluded for instance by ip or by user-agent in your settings, Woopra will drop the request."
      - "401 -- Unauthorized: you have secure tracking enabled, but the request is not authenticated"
      - "Tracking data is logged, but triggers are not run, and interface is locked out. Upgrade to see your data."
      - "will generate a random value and place it in the cookie field of the visitor"
  - url: https://docs.woopra.com/reference/the-javascript-snippet
    quotes:
      - "adding this will not track any events"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "project: this.config(KEY_DOMAIN) || Woopra.getHostnameNoWww()"
      - "o._warn = 'no_domain';"
      - "const isDownloadFileType = downloadFileTypeRegexp.test(link.pathname);"
  - url: https://docs.woopra.com/reference/woopraidentify
    quotes:
      - "Calling identify() does not send anything to Woopra"
  - url: https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
    quotes:
      - "since the ID does not match, the new data will not merge with profile 1 and will become a new profile"
  - url: https://docs.woopra.com/docs/hubspot
    quotes:
      - "this can create two separate profiles if you do not identify them using woopra.identify"
      - "HubSpot doesn't pass the Woopra cookie with the HubSpot form"
  - url: https://docs.woopra.com/docs/queued-events
    quotes:
      - "If the event is queued, then we'll still receive the tracking request, but the run script may not fire."
      - "Limit the number of segment join/leave events"
      - "Limit the number of inject script triggers"
      - "Make sure there are no infinite loops that may be causing profiles to be too large."
      - "lifetime fields such as lifetime counts and sums that must scan complete profile histories"
  - url: https://docs.woopra.com/docs/generated-visit-properties
    quotes:
      - "that ip will belong to a server in a data center"
      - "They will usually be the center point of a given city or neighborhood"
  - url: https://docs.woopra.com/docs/configuring-your-schema
    quotes:
      - "the new properties will not be automatically added to the existing Schema"
      - "manually make the property modifications yourself"
  - url: https://docs.woopra.com/docs/why-are-my-stats-different-on-woopra-than-on-google-analytics
    quotes:
      - "so using the action count would be the closest to what they track"
      - "Woopra never uses any kind of sampling."
      - "does that count include variations on the page like"
      - "we merge profiles based on a common identifier like an email address"
  - url: https://docs.woopra.com/docs/generate-a-har-file-for-troubleshooting
    quotes:
      - "Any individual with access to the HAR file can potentially view the data transmitted during the recording"
      - "we may require you to generate a HAR file"
  - url: https://docs.woopra.com/docs/data-loader-overview
    quotes:
      - "we cannot un-merge profiles"
order: 1
---

## No data at all

Open the browser's Network tab, load a page and filter for `woopra.com/track/`.

| What you see | Cause | Fix |
|---|---|---|
| No request | The snippet is there but `woopra.track()` is not. The snippet tracks nothing by itself[^2] | Add the call |
| Request blocked | An ad blocker, or your [Content Security Policy](doc:woopra/setup/install#3-allow-it-in-your-content-security-policy) | Test without the blocker, or allow the hosts |
| `_warn=no_domain` in the request | `domain` is missing from `woopra.config`, so the host name is used as the project[^3] | Set it to your project name |
| `403` | The project name is wrong, or you match an exclusion[^1] | Correct the name, or test from outside the excluded network |
| `401` | Secure tracking is on[^1] | Turn it off if you track from the browser |

If you contact support, they may ask for a HAR file. It can contain cookies and personal data,[^11] so clean it before you send it.

## Only the first screen of a single-page app is tracked

The snippet runs once per page load. Call `woopra.track()` [from your router](doc:woopra/setup/install#single-page-apps).

## A user's properties never appear

`identify()` sends nothing by itself.[^4] Follow it with `track()` or `push()`.

## An event property is missing from reports

The event existed before you added the property. Woopra does not add new properties to a schema that already exists, so add it there by hand.[^9]

## One person appears as two

- They used a second device or browser and never logged in there.
- They crossed to another domain without [cross-domain setup](doc:woopra/setup/cross-domain).
- The two profiles have different `id` values. A shared email does not join them.[^5]
- They filled in an embedded HubSpot form. HubSpot does not pass on Woopra's cookie, so the submission makes a second profile unless your page also calls `woopra.identify` with the email.[^6]

## Many people appear as one

The same identifier was sent for different people, often through a placeholder ID, a shared computer or a forwarded personal link. [Identify people](doc:woopra/setup/identify-users#mistakes-that-merge-strangers) explains each. Woopra cannot separate merged profiles,[^12] so fix the code and then [delete the profile](doc:woopra/admin/delete-data) if it is worthless.

## Server events land on nameless profiles

The request had no identifier, so Woopra invented one.[^1] Send `cv_id`, `cv_email` or the browser's cookie.

## Visitors appear in the wrong city

If it is one city with a data center, a server is sending events without the visitor's `ip`.[^8] See [Server-side tracking](doc:woopra/setup/server-side#parameters). If locations are only a little off, that is normal: coordinates usually point to the middle of a city or neighborhood.[^8]

## Page links are counted as downloads

The tracker checks whether the path ends in a listed extension, with or without a dot,[^3] so links to `/learn/css` or `/nodejs` count. Set `download_extensions` to only the types you need, such as `['pdf', 'zip']`.

## A script trigger does not run

Woopra took too long to evaluate the event and answered `queued`. The event is kept, but the script may not run. To speed it up, use fewer inject-script triggers, segment join and leave events and lifetime metrics, and look for a loop that floods one profile with events.[^7]

## The interface is locked

The project is over its quota and the API is answering `402`. Data is still logged, and you see it again after upgrading.[^1] [Limits](doc:woopra/reference/limits#over-the-event-quota) covers how this differs from the pricing page.

## Numbers differ from Google Analytics

Compare Woopra's **event** count with Google's, not its people count, which merges one person's devices. Match the page filter as well, since one tool may include query strings and the other not. Woopra does not sample its reports.[^10]

Woopra's article on this describes an older version of Google Analytics, so do not rely on what it says about Google.
