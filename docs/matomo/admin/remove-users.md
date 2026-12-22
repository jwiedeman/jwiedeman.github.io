---
title: Remove a user
summary: A Super User deletes the account from Administration → System → Users and confirms with their password. An Admin can only set the person's role to No access on their own sites.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/general/manage-users
    quotes:
      - 'delete any user they want to delete'
      - 'can change a user’s role for the websites they are administrators of, but nothing else'
      - 'In Matomo, navigate to Administration > System > Users.'
      - 'use the Permissions tab in the User Edit Form'
      - 'To change the role for multiple websites, use a Bulk Action'
  - url: https://matomo.org/faq/cloud/how-to-invite-team-members-to-matomo-cloud/
    quotes:
      - 'click the delete icon and confirm by entering your Superuser password'
      - 'This action is permanent and cannot be undone.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/Model.php
    quotes:
      - '$this->deleteUserAccess($userLogin);'
      - '$db->query("DELETE FROM " . $this->tokenTable . " WHERE login = ?", $userLogin);'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/Dashboard/Dashboard.php
    quotes:
      - '$this->getModel()->deleteAllLayoutsForUser($userLogin);'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/ScheduledReports/ScheduledReports.php
    quotes:
      - '$this->getModel()->deleteAllReportForUser($userLogin);'
      - '$model->deleteUserReportForSite($userLogin, $idSite);'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/SegmentEditor/SegmentEditor.php
    quotes:
      - '$this->transferAllUserSegmentsToSuperUser($userLogin);'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/API.php
    quotes:
      - 'If user is not a super user check if the user was invited by the current user and is still pending.'
  - url: https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
    quotes:
      - 'In case your account was deleted, Superusers can set up a new one with the same email and assign the appropriate access.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/lang/en.json
    quotes:
      - 'There has to be at least one user with Super User access.'
      - '"PrivNone": "No access"'
  - url: https://matomo.org/faq/general/what-is-the-billing-owner-permission-in-matomo/
    quotes:
      - 'Only Billing Owners can grant Billing Owner permissions.'
      - 'contact Matomo Cloud support if your Billing Owner has left your company'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'We recommend creating a user specifically for accessing the Tracking API, and give the user only write permission on the website(s).'
order: 4
---

## Delete the account (Super User)

1. Open [[fact:matomo#users_path]].[^1]
2. Click the delete icon next to the user.[^2]
3. Confirm with your own password.[^2]

Deletion is permanent.[^2] Matomo's documentation does not list what goes with the account. The 6.0.1 source code shows at least this:

| Deleted | Kept |
|---|---|
| Access to every site, and API tokens[^3] | Segments the person created, which pass to a Super User[^6] |
| Dashboard layouts[^4] | |
| Scheduled email reports, including those sent to other people[^5] | |

Recreate any emailed report that others depend on under another account first. If you delete someone by mistake, create a new user with the same email and give the roles again.[^8]

## Take away access to some sites (Admin)

An Admin cannot delete accounts,[^1] except a still-pending invitation they sent themselves.[^7] Instead, edit the user, open **Permissions**, and set the role to **No access**[^9] on each of your sites, or use **Bulk actions** for several at once.[^1] The account stays and keeps any access it has elsewhere. Its scheduled email reports for those sites are deleted.[^5]

## When someone leaves

1. If they are a Super User, give someone else that access first. Matomo insists on at least one.[^9]
2. On Cloud, if they are the Billing Owner, have them add a replacement. Only a Billing Owner can; if they have already gone, contact Matomo support.[^10]
3. Look for integrations that use their API token: dashboards, server-side tracking, log import. The token dies with the account.[^3] Move each one to a dedicated user. For tracking, Matomo recommends a user with only Write.[^11]
4. Then delete the account.
