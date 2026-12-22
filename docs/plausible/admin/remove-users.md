---
title: Remove a user
summary: An Owner or Admin opens Team settings → General and clicks the trash icon next to the member; a guest is removed from the site's People section instead. API keys the person made stop reaching the team's sites.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/users-roles
    quotes:
      - "Click the trash icon next to the name of the person you'd like to remove and confirm"
      - "you need to be an owner or an admin of a team to remove team members"
      - "Click on the current role next to the name of the person you'd like to remove"
      - "Click Remove member"
      - "Click Leave next to the site and confirm"
      - "Click on Guest sites in the left-hand sidebar."
      - "Click on the Leave team button."
      - "Only owners can grant the Owner role or change another owner's role."
  - url: https://plausible.io/docs/sites-api
    quotes:
      - "If the key owner leaves or is removed from the team, the key can no longer access that team's sites."
      - "The API key role restrictions are the same for Stats API and Sites API keys."
  - url: https://plausible.io/docs/transfer-account-ownership
    quotes:
      - "Reset the password using the account email address"
      - "Change the account email address to one you control"
      - "Transfer individual sites out to another Plausible account"
      - "Resetting the password does not disable two-factor authentication (2FA)."
      - "We'll ask you to verify ownership before making any changes."
      - "You will need to start a new subscription there, and we can cancel the old one."
order: 4
---

## Before you remove anyone

Find out whether they created an API key. A key stops working for the team's sites as soon as its owner leaves or is removed,[^2] so a report or integration built on it fails that day. Create a replacement key under someone who is staying and swap it in first.

## A team member

You need to be an Owner or Admin.[^1]

1. Open [[fact:plausible#team_settings_path]] for the right team.
2. Click the trash icon next to the person's name and confirm.[^1]

## A guest

1. Open the site's settings, then **People**.
2. Click the guest's current role and choose **Remove member**.[^1]

A guest was invited to one site at a time, so repeat this on every site they were given.

People can also leave by themselves: guests from **Account settings → Guest sites**, members with **Leave team** in Team settings.[^1]

## When an Owner leaves

Before they go, have them make someone else an Owner, because nobody but an Owner can.[^1]

If the only Owner has already left, it depends on the mailbox:[^3]

- **You still control their email address.** Reset the password, sign in, then change the account email or transfer the sites. The reset does not switch off two-factor authentication, so you also need a code or a recovery code.
- **You do not.** Contact Plausible support. They verify ownership, then can move the sites to your account, where you start a new subscription.
