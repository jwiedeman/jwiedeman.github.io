---
title: Delete data
summary: Delete one person with the profile delete endpoint of Woopra's REST API using their profile ID; everything else ages out after the retention period.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/profile-delete
  - https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
  - https://www.woopra.com/pricing
  - https://www.woopra.com/gdpr
order: 4
---

## One person

Woopra's REST API has a delete call for a profile:

```sh
curl -X DELETE -u "API_ID:API_SECRET" \
  "https://www.woopra.com/rest/3.10/profile/delete?project=mybusiness.com&pid=PROFILE_ID"
```

`pid` is Woopra's internal profile ID, not your user ID or email. Find it from the profile or through the profiles API. The call uses HTTP Basic authentication; we have not run it and the credential names are placeholders.

Before deleting, stop the person being tracked again (for example with an exclusion on their email), or their next visit creates a fresh profile. Remember that data sent onward by triggers, webhooks or integrations is not deleted.

Woopra's help pages do not describe a delete button in the interface or how long deletion takes. For erasure requests under GDPR, Woopra offers a data processing addendum; ask support how deletions are confirmed.

## Old data

Data older than the plan's retention, [[fact:woopra#pro_retention]] on Pro, is removed. Woopra does not document a way to delete individual events or properties; changing the schema only changes how they are shown.
