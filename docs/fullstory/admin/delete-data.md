---
title: Delete data
summary: An Admin can erase one user from their user card, or one session from its replay; the API deletes users by uid, and whole segments or date ranges go through Fullstory Support or, for segments, the detections wizard.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020828373
    quotes:
      - "At the bottom of every user detail card there's a delete user button."
      - "the delete user button is only available for Admins of a Fullstory account"
      - "This is a permanent action and cannot be undone."
      - "you'll receive an email confirmation that their data has been deleted"
      - "you may also need to delete their data from the data warehouse where you are storing Fullstory's data exports"
  - url: https://help.fullstory.com/hc/en-us/articles/360020827493
    quotes:
      - "Access the session in playback, click on the vertical ellipsis on the user card, and delete the session."
      - "reach out to our Support team with a link to the exact segment of sessions that should be permanently deleted"
      - "reach out to our Support team with the exact start and end timestamps"
      - "Enable detections and use the detections wizard to run a segment-based deletion."
      - "Deleting sessions will not free up session quota."
  - url: https://help.fullstory.com/hc/en-us/articles/360020624174
    quotes:
      - "Any user that you've identified with a user id can be removed from Fullstory using our API."
      - "This call requires an Admin and Admin API key."
      - "https://api.fullstory.com/v2/users?uid={uid}"
      - "It returns an operation ID that you can use to query the status of the operation later."
      - "it is recommended that you make this API call first to verify that the user you're about to delete"
  - url: https://developer.fullstory.com/server/authentication/
    quotes:
      - "Architect — View, export, and delete user data."
  - url: https://help.fullstory.com/hc/en-us/articles/360020829553
    quotes:
      - "Fullstory will block data capture while the user is being deleted"
  - url: https://help.fullstory.com/hc/en-us/articles/360032975713
    quotes:
      - "to immediately pause data capture"
      - "an account administrator should reach out to our Support team requesting sensitive data to be deleted from your account"
  - url: https://help.fullstory.com/hc/en-us/articles/360020623394
    quotes:
      - "Fullstory data is deleted six months after your account cancellation date."
      - "If you wish for all of your data to be deleted at the time of account cancellation"
order: 5
---

| To delete | Do this |
|---|---|
| One person and all their sessions | Open their user card, click the delete button at the bottom and confirm. Admins only. Fullstory emails you when it is done[^1] |
| One session | Open the replay, click **⋮** on the user card and delete the session. Admins only[^2] |
| A segment, or a span of time | An Admin or umbrella manager sends Support the segment link, or the exact start and end times with the time zone. For a segment you can instead turn on detections and use the detections wizard[^2] |

Deletion is permanent.[^1] It does not give you back any session quota.[^2]

## With the API

This works for people you have [identified](doc:fullstory/setup/user-id) with a uid.[^3] Look the user up first, so you delete the right one:

```bash
curl -H 'Authorization: Basic YOUR_API_KEY' \
  'https://api.fullstory.com/v2/users?uid=USER_UID'

curl -X DELETE -H 'Authorization: Basic YOUR_API_KEY' \
  'https://api.fullstory.com/v2/users?uid=USER_UID'
```

The requests follow Fullstory's help article and were not run. The delete call returns an operation ID at once and works in the background.[^3] Until it finishes, Fullstory blocks capture for that person.[^5]

Fullstory's pages disagree about the key you need. The help article asks for an Admin key,[^3] while the developer guide says an Architect key can delete user data.[^4] Treat every Architect key as able to delete.

## What deletion does not reach

- **Your exports.** Copies you already pulled into a warehouse stay there until you delete them.[^1]
- **Visitors you never identified.** They have no uid for the API to look up.[^3] Find one of their sessions and delete from the user card.

## If sensitive data was captured

Pause capture first, in **Settings → Data Capture and Privacy → Data Capture**. Then fix the [masking rule](doc:fullstory/setup/masking), ask Support to delete what was recorded, and turn capture back on.[^6]

## When you leave Fullstory

Data is kept for six months after you cancel, in case you come back. Ask Support if you want it gone sooner.[^7]
