---
title: Remove a user
summary: A Super User deletes the account from Administration → System → Users, confirming with their password; an Admin can only set the person's role to No access on their own sites.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/general/manage-users
  - https://matomo.org/faq/cloud/how-to-invite-team-members-to-matomo-cloud/
  - https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/UsersManager/Model.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/ScheduledReports/ScheduledReports.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/SegmentEditor/SegmentEditor.php
order: 4
---

## Delete the account (Super User)

1. Open [[fact:matomo#users_path]].
2. Click the delete icon next to the user.
3. Confirm with your Super User password.

Deletion is permanent. According to the Matomo source, it removes the account, its access, its API tokens, its dashboard layouts and its scheduled email reports. Segments the person created are not lost: they are handed to a Super User. If they sent emailed reports to other people, recreate those under another account first.

If you delete someone by mistake, create a new user with the same email and give the roles again.

## Take away access to some sites (Admin)

An Admin cannot delete accounts. Instead, open the user, go to **Permissions**, and set the role to **No access** on each of your sites, or use **Bulk actions** to do several at once. The account stays and keeps any access it has elsewhere. Its scheduled email reports for those sites are deleted.

## When someone leaves

1. Remove or downgrade their account.
2. If they were a Super User, check that at least one other person still is.
3. On Cloud, if they were the Billing Owner, have another Billing Owner add a replacement first; only a Billing Owner can.
4. Check for API tokens used by integrations under their name. Integrations should run under a dedicated user so they survive staff changes.
5. If the Tracking HTTP API or the log importer uses their token, it will start failing; move it to a dedicated Write user.
