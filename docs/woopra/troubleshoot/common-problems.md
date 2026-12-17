---
title: Common problems
summary: Woopra faults as symptom, cause and fix, from no data and split or merged profiles to missing server events, queued triggers and numbers that differ from Google Analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/intro-http-tracking
  - https://docs.woopra.com/reference/woopraidentify
  - https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
  - https://docs.woopra.com/docs/queued-events
  - https://docs.woopra.com/docs/spas
  - https://docs.woopra.com/docs/serverside-tracking
  - https://docs.woopra.com/docs/why-are-my-stats-different-on-woopra-than-on-google-analytics
  - https://docs.woopra.com/docs/generate-a-har-file-for-troubleshooting
order: 1
---

## No data at all

| Cause | Fix |
|---|---|
| `woopra.config` missing or `domain` wrong | The project name must match exactly; requests without a valid project are dropped |
| Snippet present but no `woopra.track()` | The snippet sends nothing on its own |
| Your IP, email or user agent is in **Exclusions** | Requests get `403`. Remove the exclusion to test |
| Secure tracking turned on | Browser requests are refused with `401`; turn it off if you track from the browser |
| Ad blocker | Test without one; expect some loss in real traffic |

In the browser's Network tab, requests go to `woopra.com/track/`. Support may ask for a HAR file of the page load.

## Only the first screen of a single-page app is tracked

The head runs once. Call `woopra.track()` from your router on each view change.

## A user's properties never appear

`identify()` was called without `track()` or `push()` afterwards, so nothing was sent.

## One person appears as two

- They used another device or browser and were never identified there.
- They crossed to another domain without [cross-domain setup](doc:woopra/setup/cross-domain).
- The two profiles have different `id` values. Matching uses the highest identifier present on both, so a shared email does not join them.
- A server event was sent without the browser's cookie or the user's ID.

## Many people appear as one

The same identifier was sent for different people: an empty email, a placeholder ID, a shared test account. Merges cannot practically be undone. Fix the code, then delete the merged profile if it is worthless.

## Server events land on nameless profiles

A request with no identifier is accepted, but Woopra invents a cookie for it, so it can never be joined to a person. Always send `cv_id`, `cv_email` or the browser's cookie.

## Browser triggers do not run

The tracking server answered `queued` (`202`) because evaluating the request took over 300 ms. Large profiles, many segment join and leave events, lifetime metrics and many inject-script triggers slow it down. Reduce those.

## The interface is locked

The project went over quota and the API answered `402`. Data is still logged; upgrade to see it.

## Numbers differ from Google Analytics

Woopra counts people across devices, measures time on page with beacons rather than the gap between hits, and does not sample. Compare its **Actions** count with Google Analytics event or view counts, and match the page filters exactly; one may include query strings and the other not.
