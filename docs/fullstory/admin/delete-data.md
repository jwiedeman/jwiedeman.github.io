---
title: Delete data
summary: Admins can erase one user and all their sessions from the user card or with DELETE /v2/users; capture is blocked for that user while deletion runs, and you get an email when it is done.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020828373
  - https://help.fullstory.com/hc/en-us/articles/360020624174
  - https://help.fullstory.com/hc/en-us/articles/360020829553
  - https://help.fullstory.com/hc/en-us/articles/4559287110039
order: 5
---

Fullstory deletes per user, which is what erasure requests under the GDPR and similar laws need. Deletion is permanent.

## In the app

Open the user's card (from any of their sessions), click **Delete user** at the bottom and confirm. You must be an Admin. Fullstory emails you when the data is gone.

## With the API

Use an Admin API key. Look the user up first so you delete the right person:

```bash
curl -H 'Authorization: Basic YOUR_API_KEY' \
  'https://api.fullstory.com/v2/users?uid=USER_UID'

curl -X DELETE -H 'Authorization: Basic YOUR_API_KEY' \
  'https://api.fullstory.com/v2/users?uid=USER_UID'
```

`USER_UID` is the uid you sent with [`setIdentity`](doc:fullstory/setup/user-id); Fullstory's own user ID works too, at `/v2/users/{id}`. These requests follow Fullstory's help article and were not run.

While a deletion is in progress, Fullstory blocks capture for that user (reason code 12).

## What deletion does not reach

- **Your exports.** Data you already pulled out through Data Export or a warehouse connection stays there. Delete it yourself.
- **Visitors you cannot identify.** Without a uid, you must find the person's sessions some other way before you can open their user card.

Otherwise data ages out at the end of your plan's [retention periods](doc:fullstory/reference/limits#retention).
