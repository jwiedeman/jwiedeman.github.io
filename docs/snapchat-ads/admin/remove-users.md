---
title: Remove a user
summary: An Organization admin removes the member from the Members page, which ends their access to every ad account; then revoke any Conversions API tokens they could have copied.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/members
  - https://developers.snap.com/api/marketing-api/Ads-API/roles
  - https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
order: 4
---

1. In Ads Manager, open **Members** in the Organization's business settings. You must be an Organization admin.
2. Open the person's profile.
3. Remove them from the Organization, or remove only an ad account role to take away one account.

Ad account roles depend on the Organization `member` role, so removing someone from the Organization ends their access to all its ad accounts. We could not read Snap's help page for the exact button labels.

## When someone leaves

1. Make sure another person holds Organization `admin`.
2. Remove them.
3. Delete and regenerate Conversions API tokens they could have seen, under **Business Details → Conversions API Tokens**. These tokens never expire on their own.
4. If they worked for an agency, ask the agency to remove them, or remove the agency's access.
