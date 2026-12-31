---
title: "Data retention and deletion"
summary: The Heap app shows 6 months to 3 years of history depending on plan; delete a person's data with the User Deletion API, which searches every environment in the account.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.heap.io/pricing
    quotes:
      - "6 months data history"
      - "12 months data history"
      - "1 Year (Add-on Additional Years)"
      - "Extend your analysis capabilities out to 3 years."
      - "Add-on for Pro, included with Premier"
  - url: https://developers.heap.io/reference/user-deletion
    quotes:
      - "The user deletion API checks all environments in your account for a matching user and deletes their records and data."
      - "Using any other environment id in the request will result in an Unauthorized response."
      - "Admins can generate and retrieve an API key by navigating to Account > Manage > Privacy & Security"
      - "Up to 10,000 users can be submitted in a single request."
      - "user_id or identity"
      - "These instructions apply to Heap data in both US and EU data centers."
      - "https://heapanalytics.com/api/public/v0/auth_token"
      - "https://heapanalytics.com/api/public/v0/user_deletion"
      - "https://heapanalytics.com/api/public/v0/deletion_status/"
      - "'pending' or 'complete'"
  - url: https://www.heap.io/blog/how-autocapture-actually-works
    quotes:
      - "We only send Virtual Events to the warehouse that you both define and choose to send over."
      - "you will receive a table with 6 months worth of data the next time a sync happens"
order: 6
---

Heap lets you analyze 6 months of history on Free, 12 months on Growth, and 1 year on Pro and Premier, which an add-on extends to 3 years.[^1] To erase one person, use the [User Deletion API](#delete-one-person), which clears every environment in the account.[^2]

## How much history you can analyze

| Plan | History |
|---|---|
| Free | 6 months |
| Growth | 12 months |
| Pro, Premier | 1 year, extendable with an add-on to 3 years |

These are the figures on Heap's pricing page.[^1] To keep more, copy the data out with Heap Connect, which is an add-on for Pro and included in Premier.[^1] It sends only the events you have defined and chosen to sync, not everything Heap captured, but each one arrives with its past data.[^3] Define and sync the events you care about before the window closes on them.

## Delete one person

The User Deletion API removes a user's records from **every environment** in the account.[^2]

1. As an Admin, open [[fact:heap#privacy_path]] and generate an API key.[^2]
2. Get a token. The username is the ID of your **Main Production** environment; any other environment's ID returns `Unauthorized`.[^2]
3. Submit up to 10,000 users in one request, each by `identity` or by Heap `user_id`.[^2]
4. Poll the status until it changes from `pending` to `complete`.[^2]

```bash
curl -X POST https://heapanalytics.com/api/public/v0/auth_token \
  -u 'MAIN_PRODUCTION_ENV_ID:API_KEY'

curl -X POST https://heapanalytics.com/api/public/v0/user_deletion \
  -H 'Authorization: Bearer ACCESS_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{ "users": [{ "identity": "USER_ID" }] }'

curl https://heapanalytics.com/api/public/v0/deletion_status/DELETION_REQUEST_ID \
  -H 'Authorization: Bearer ACCESS_TOKEN'
```

`ACCESS_TOKEN` is the `access_token` in the first response, and `DELETION_REQUEST_ID` is the `deletion_request_id` in the second. Not run; it follows Heap's reference. Unlike the [collection APIs](doc:heap/setup/server-side), which have a separate EU host, deletion uses the same `heapanalytics.com` address for US and EU accounts.[^2]

Check your warehouse as well: the API reference describes deletion in Heap environments only and says nothing about rows already synced.
