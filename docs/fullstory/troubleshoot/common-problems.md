---
title: Common problems
summary: How to read Fullstory's capture reason codes, and fixes for no sessions, sudden stops, split sessions, mega users and fewer sessions than analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020829553
  - https://help.fullstory.com/hc/en-us/articles/360020624654
  - https://help.fullstory.com/hc/en-us/articles/360020828113
  - https://help.fullstory.com/hc/en-us/articles/360020624614
  - https://help.fullstory.com/hc/en-us/articles/360020622854
  - https://help.fullstory.com/hc/en-us/articles/360020623854
order: 1
---

## Capture is blocked

Open the page with the **Network** tab, find the request to `page`, and read its status. 200 means capturing. 202 means Fullstory's servers refused it, and the response gives a `reason_code`:

| Code | Meaning | Fix |
|---|---|---|
| 1 | Account does not exist | Reinstall the snippet from [[fact:fullstory#snippet_path]] |
| 2 | Account disabled | Capture switched off in settings, a mobile app on a plan without mobile, or the account is disabled |
| 3 | Over quota | Wait for the cycle to reset or raise the plan |
| 4 | Domain blocked | Check domain rules; they match the address exactly and the first matching rule wins |
| 5, 6, 7 | IP, user agent or country blocked | Check the block lists |
| 8 | Traffic ramping | New large accounts are ramped up gradually; contact support if it persists |
| 9 | Invalid URL | Contact support with the steps you took |
| 10 | Visitor opted out at fullstory.com/optout | Expected |
| 11 | Snippet out of date | Reinstall it |
| 12 | User being deleted | Expected during deletion |

No `page` request at all means the snippet did not run: missing, blocked by your [CSP](doc:fullstory/setup/install#3-content-security-policy), or blocked by an ad blocker.

## Capture stopped for everyone

The session quota is used up (code 3). Capture resumes at the next cycle. [[fact:fullstory#subscription_path]] shows usage and the reset time.

## A user's sessions split or merge wrongly

- Calling `setIdentity` with a new uid on an identified user splits the session and creates a new user. Setting `uid` in `setProperties` does the same.
- Without `FS('setIdentity', { anonymous: true })` at logout, the next person on the same browser can merge into the last.
- A visitor idle for [[fact:fullstory#session_timeout]] starts a new session, sometimes mid-page.

## A "mega user" warning

Many browsers share one uid, usually because a placeholder such as `guest` or a company ID was passed to `setIdentity`. Fullstory stops joining sessions to that uid and may suspend capture. Only identify individual, logged-in people.

## Fewer sessions than your analytics tool

Visitors with ad blockers, visitors who opted out, blocked IPs, countries and domains, consent you have not been given, and any sampling you added all reduce Fullstory's count. Remove custom sampling before asking Fullstory support to investigate a gap.

## Masked text breaks a segment

Segments and funnels that match on visible text stop matching once that text is masked, for example after switching to Private by Default. Match on CSS selectors instead.
