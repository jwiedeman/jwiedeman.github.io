---
title: Remove a user
summary: Deactivate a user to suspend access and keep their alerts on hold, or delete them to remove the account and all its alerts and subscriptions for good; the Owner must be transferred first.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.chartbeat.com/hc/en-us/articles/360018521914-Deactivate-a-user-s-account
  - https://help.chartbeat.com/hc/en-us/articles/360019947673-Delete-a-user-s-account
  - https://help.chartbeat.com/hc/en-us/articles/360018521934-Reactivate-a-user-s-account
order: 4
---

## Deactivate

Use this for leave or a temporary block. The person is signed out everywhere and cannot sign in; their alerts and report subscriptions are suspended.

1. Open [[fact:chartbeat#users_path]] and click the person.
2. Click **Profile**.
3. Set **Account Status** to **Inactive** and click **Save Changes**.

Reactivate the same way.

## Delete

Use this when someone has left. It cannot be undone and removes their alerts, report subscriptions and Slack integrations.

1. Open **Users** and find the person.
2. Click **⋯** beside them and choose **Delete**.
3. Confirm.

The Owner cannot be deleted here. Ask support@chartbeat.com to transfer ownership first.

Before deleting, check whether shared Slack alerts or scheduled reports run under their account, and recreate them under someone else. Deletion removes all records of the user, so expect any personal API keys of theirs to stop working; move integrations to a key you control first.
