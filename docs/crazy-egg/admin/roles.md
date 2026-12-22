---
title: Roles
summary: Crazy Egg has three access levels, Admin, Member (also called Manager) and Read-Only, each given for all sites or chosen ones; only Admins handle billing, people, sites and IP blocking.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/team-member-permissions/
    quotes:
      - "Crazy Egg has three levels of access available for users: Admin, Manager, and Read-only."
      - "Admins can make someone an Admin, Manager, or Read-Only member and give them access to all websites or only specific sites."
      - "Members can create, view, and delete Snapshots and A/B Tests. They can also view and delete Recordings."
      - "Read-Only members can only view Snapshots, Recordings, and A/B Tests."
      - "* Change Recordings settings"
      - "* Add new sites/domains *Block IPs"
  - url: https://support.crazyegg.com/knowledge-base/video-recordings-masking-elements/
    quotes:
      - "Owners and Managers can select which elements to mask."
  - url: https://support.crazyegg.com/knowledge-base/how-do-i-change-the-account-owners-email-address/
    quotes:
      - "Go to My Account → Manage Account → Change Email."
      - "Prefixing with D_ frees up the email address and prevents conflicts during the transfer."
      - "Share your account password with them so they can log in."
  - url: https://support.crazyegg.com/knowledge-base/single-sign-on/
    quotes:
      - "If you require SSO and are on one of our standard plans, please reach out to our support team for add-on options."
      - "We only support SAML-based SSO (we don’t support OpenID Connect or OAuth)."
      - "The SSO feature can be accessed under the My Account, manage account section."
  - url: https://www.crazyegg.com/pricing
    quotes:
      - "SAML Single Sign On (SSO)"
order: 1
---

Crazy Egg's permissions article sets out three levels:[^1]

| Level | Can | Cannot |
|---|---|---|
| **Admin** | Everything, including billing, plans, people and sites | |
| **Member** | Create, edit and delete heatmap reports and A/B tests; view and delete recordings; turn recordings on and change their settings | See billing, change plans, edit people, add sites, block IP addresses |
| **Read-Only** | View heatmap reports, recordings and A/B tests | Change or delete anything |

The same article calls the middle level both "Member" and "Manager". Each person gets all sites or only specific ones.[^1]

Two things follow from the Member level that are easy to miss. A Member can permanently delete recordings, and can change [masking](doc:crazy-egg/setup/masking),[^2] so treat it as access to visitor privacy settings and not only to reports.

## The account owner

We found no transfer option. Instead, the owner changes the address under **My Account → Manage Account → Change Email** to the new owner's, then shares the account password with them. If that address already belongs to a team member, the member has to change theirs first.[^3] The new owner should change that password straight away.

## Single sign-on

Single sign-on is part of the Enterprise plan.[^5] On other plans, ask support about buying it as an add-on. It is SAML only, not OpenID Connect or OAuth, and is set up under **My Account → Manage Account**.[^4]

How to [add someone](doc:crazy-egg/admin/add-users) and [remove someone](doc:crazy-egg/admin/remove-users).
