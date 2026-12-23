---
title: Common problems
summary: How to read Fullstory's capture reason codes, and fixes for sudden stops, split sessions, broken-looking replays, missing people and counts that differ from other analytics tools.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020829553
    quotes:
      - "you'll get an HTTP status code of 200 in return. If data capture is blocked, you'll get a 202 status code in return"
      - "1 Account does not exist"
      - "Your Fullstory account has been disabled. If this is the case, please reach out to our Support team"
      - "You are attempting to deploy Fullstory in your mobile app but have not yet upgraded to a paid plan"
      - "3 Over quota You've exceeded your session quota."
      - "4 Domain Filter"
      - "the first rule that matches will win out"
      - "5 IP Filter You've blocked this particular IP address."
      - "6 User Agent You've blocked this particular User Agent."
      - "7 Geography You've blocked this particular geolocation."
      - "8 Traffic Ramping"
      - "9 Invalid URL"
      - "10 Opt Out Cookie"
      - "11 Invalid Data Capture Script"
      - "12 User actively being deleted"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624654
    quotes:
      - "data capture within Fullstory will be paused until your next cycle"
  - url: https://help.fullstory.com/hc/en-us/articles/360020828113
    quotes:
      - "Attempting to call the identify API on an already-identified user will split the session and create a new, separate user."
      - "setting the uid field in user properties API is equivalent to calling the identify API"
      - "they share the same cookie"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624614
    quotes:
      - "the session will split in the middle of a single page"
  - url: https://help.fullstory.com/hc/en-us/articles/1500006760941
    quotes:
      - "it's common to see a 5-15% difference in sessions, visits, or visitors"
      - "however, you can adjust the session timeout in Google Analytics"
      - "Blended uses machine learning estimations."
      - "Fullstory can only capture data after CMP consent"
      - "If you see more than a 15% difference"
      - "we cannot troubleshoot unless you are sampling the exact same user activity"
  - url: https://help.fullstory.com/hc/en-us/articles/360036645174
    quotes:
      - "has either installed a third-party extension (such as Ghostery or uBlock) or has strict browser settings"
      - "setting up Custom Endpoints or Fullstory Relay"
  - url: https://help.fullstory.com/hc/en-us/articles/18612999473175
    quotes:
      - "usage of Custom Endpoints may impact some consumer's Global Privacy Controls (GPC)"
      - "points the hostname you selected to the IP address provided by Fullstory"
  - url: https://help.fullstory.com/hc/en-us/articles/360020829473
    quotes:
      - "they must be publicly accessible to our backend servers so we can fetch them directly"
      - "Fullstory can't snapshot a resource if our servers (outside your network) can't access it."
  - url: https://help.fullstory.com/hc/en-us/articles/360044349073
    quotes:
      - "you will need to leverage CSS selectors in search where you might have searched using text"
      - "pre-existing segments, event funnels, or Conversions funnels that are based on text elements"
  - url: https://help.fullstory.com/hc/en-us/articles/360020827433
    quotes:
      - "we cannot recommend using this feature to guarantee compliance with legal or security requirements"
  - url: https://help.fullstory.com/hc/en-us/articles/360032975813
    quotes:
      - "Confirm that the call to fs.js has a status of 200. If not, this is a sign that Fullstory was not properly deployed on this page."
  - url: https://help.fullstory.com/hc/en-us/articles/360032975773
    quotes:
      - "replay will work as long as the Fullstory customer is watching the replay on the same internal network"
order: 1
---

## Capture is blocked

Open the page with the **Network** tab showing, find the request to `page`, and read its status. 200 means it is capturing. 202 means Fullstory's servers refused, and the response holds a `reason_code`:[^1]

| Code | Meaning | What to do |
|---|---|---|
| 1 | Account does not exist | Install the snippet again from [[fact:fullstory#snippet_path]] |
| 2 | Account disabled | Check that capture is on in Settings. Also given for a mobile app on a plan without mobile, or when Fullstory has disabled the account; ask Support |
| 3 | Over quota | Wait for the next cycle or raise the plan |
| 4 | Domain blocked | Enter the domain exactly as the address bar shows it, with or without `www`. The first matching rule wins, so check the order |
| 5, 6, 7 | IP address, user agent or country blocked | Check the block lists |
| 8 | Traffic ramping | Accounts with a large quota are opened up gradually. Contact Support |
| 9 | Invalid URL | Send Support the address and your steps |
| 10 | Visitor opted out of Fullstory everywhere | Nothing |
| 11 | Snippet out of date | Install it again |
| 12 | User being deleted | Wait for the [deletion](doc:fullstory/admin/delete-data) to finish |

If there is no `page` request at all, look for `fs.js`. Unless it loads with status 200, Fullstory is not properly installed on the page.[^11] The snippet may be missing, or your [CSP](doc:fullstory/setup/install#3-content-security-policy) or an ad blocker stopped it.

Country rules go by IP address. Fullstory itself says not to rely on them for legal compliance.[^10]

## Capture stopped for everyone

The session quota has run out (code 3). Capture resumes with the next cycle.[^2] [[fact:fullstory#subscription_path]] shows usage and the reset time. [Limits](doc:fullstory/reference/limits#session-quota) covers paid overages and how to make a quota last.

## A user's sessions split or merge wrongly

- **Split, with a new user:** `setIdentity` was called with a different uid, or `setProperties` contained a different one.[^3]
- **Split mid-page, same user:** the visitor was idle for [[fact:fullstory#session_timeout]].[^4]
- **Several people in one user:** they share a browser, and so a cookie,[^3] or your code sends them all the same uid. See [Identify users](doc:fullstory/setup/user-id#logging-out).

## Certain people never appear

Ad blockers such as uBlock and Ghostery stop Fullstory. It offers two ways to send the data through your own domain, Custom Endpoints and Relay.[^6] For Custom Endpoints, Fullstory prepares a hostname on request, and you add a DNS record and change the snippet.[^7] Fullstory warns that it may affect how visitors' Global Privacy Control signals work,[^7] so ask whoever handles privacy first.

## Counts differ from another analytics tool

Fullstory calls a gap of 5 to 15% normal and will look into more than 15%.[^5] Check these first:[^5]

- Fullstory waits for consent and the other tool does not, or the reverse.
- Somebody changed the session timeout in Google Analytics. Fullstory's is 30 minutes.
- GA4's **Blended** reporting identity adds estimated users, which nothing else can match.
- Your own sampling code. Fullstory will not investigate while the two tools sample differently.

## Replays have no images or styling

Fullstory's servers download your images, fonts and stylesheets to rebuild the page. Files behind a login or on an internal network cannot be fetched.[^8] Make them public, or, for an internal site, watch the replay from the same network.[^12] Also check whether a [URL privacy rule](doc:fullstory/setup/masking#beyond-page-elements) is blocking their addresses.

## A segment stopped matching after masking

Segments and funnels that match on visible text stop working once that text is masked. Match on CSS selectors instead.[^9]
