---
title: Data history and deletion
summary: The Heap app shows 6 to 36 months of history depending on plan; delete a person's data through Privacy & Security or the User Deletion API, and remove definitions by archiving them.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271837236113-Data-history
  - https://help.heap.io/hc/en-us/articles/37271963477393-How-do-I-delete-end-user-data-in-Heap
  - https://help.heap.io/hc/en-us/articles/37271973357329-How-do-I-delete-data-from-Heap
  - https://developers.heap.io/reference/user-deletion
  - https://help.heap.io/hc/en-us/articles/37271939081617-What-cookies-does-Heap-set-and-what-are-they-used-for
order: 6
---

## How much history you can analyze

| Plan | History | Maximum |
|---|---|---|
| Free | 6 months | 6 |
| Growth | 12 months | 12 |
| Pro | 12 months | 36 |
| Premier | 12 months | 36 |

Heap adds one month to each figure. Pro and Premier can buy up to two 12-month units. History limits apply to the Heap app only, not to data already synced through Heap Connect, which is the way to keep more than three years.

## Delete one person

Admins can:

1. **In the app:** [[fact:heap#privacy_path]] → **Start New Request**, choose a user property (such as identity or email) and its value. One request per value. **View Existing Request** shows progress.
2. **By API:** in the same page, choose **Use the API**, generate an API key, then:
   - `POST https://heapanalytics.com/api/public/v0/auth_token` with Basic auth (`app_id` as user, API key as password) to get a token;
   - `POST https://heapanalytics.com/api/public/v0/user_deletion` with up to 10,000 users per request;
   - check `GET .../deletion_status/<deletion_request_id>`.

The API uses the Main Production `app_id` and searches every environment in the account. Heap also documents a no-code route through Postman for bulk requests.

## Delete other data

| Need | Do |
|---|---|
| Remove an event, property or segment definition | Archive it |
| Data sent to the wrong environment | Delete the environment and create a new one (not possible for Main Production; contact support) |
| IP or location already collected | Contact support |
| Sensitive data sent by mistake | Contact support immediately |

## Cookies

Heap's own cookies last 13 months minus one day, and its event properties from `addEventProperties` are cleared after 13 months unless `clearEventPropertiesOnNewUser` clears them sooner.
