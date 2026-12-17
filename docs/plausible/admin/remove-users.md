---
title: Remove a user
summary: An Owner or Admin opens Team settings → General (or the site's People section for a guest), clicks the person's role and chooses Remove member; their account stays, but they lose access to that team's sites.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/users-roles
  - https://plausible.io/docs/transfer-account-ownership
order: 4
---

## A team member

1. Open [[fact:plausible#team_settings_path]] for the right team.
2. Click the person's current role.
3. Click **Remove member**.

## A guest

1. Open the site's settings, then **People**.
2. Click the guest's current role and choose **Remove member**.

Guests can also leave a site themselves from **Account settings → Guest sites**, and members can leave a team with **Leave team** in Team settings.

Removing someone only takes away access to this team's sites. Their Plausible account, and any other teams they belong to, are not touched. API keys are personal and scoped to a team; Plausible does not document what happens to a removed member's keys, so move integrations to a key of your own before you remove the person who set them up.

## When an Owner leaves

Before they go, have them make someone else an Owner. If the only Owner has left and your organization still controls their email address, reset the password, sign in, and change the account email or transfer the sites. Otherwise contact Plausible support, which verifies ownership before changing anything. A password reset does not switch off two-factor authentication. Check the Billing role as well, so invoices keep reaching someone.
