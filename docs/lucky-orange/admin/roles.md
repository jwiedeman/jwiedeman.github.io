---
title: Roles
summary: Lucky Orange has one Account Owner plus Admin, Creator and Member roles; every role can watch and delete recordings, block visitors and chat, so the differences are in creating content, managing people and billing.
status: proven
checked: 2026-12-22
sources:
  - url: https://help-preview.luckyorange.com/article/282-how-to-use-roles-and-permissions
    quotes:
      - "Last updated on January 18, 2022"
      - "Delete Session Recordings x x x x"
      - "Save a segment x x x x Block/unblock visitors x x x x"
      - "Create Surveys x x x Create Announcements x x x Create Funnels x x x Manage teams x x x"
      - "Access team Chat ratings and feedback x x Access team Chat logs x x Revise member roles x x Add member x x"
      - "Update site information x Update account information x Update billing information x"
      - "What admins can’t do: Update billing information Update account settings Update site settings"
      - "Update site settings, including the tracking code"
      - "Analytics: Includes analyzing Dynamic Heatmaps, Form Analytics and Funnels"
      - "Account owner permissions can only be adjusted by transferring ownership to another team member."
  - url: https://help-preview.luckyorange.com/article/276-how-to-add-a-new-member
    quotes:
      - "Last updated on May 21, 2026"
      - "Admin: Access to all areas of the app, including administrative settings such as site settings, account settings, billing information and member roles"
      - "select which sites you want to add them to"
  - url: https://help-preview.luckyorange.com/article/470-faq-when-do-account-sessions-reset
    quotes:
      - "Only Account Owners can access Plan & Billing information."
  - url: https://help-preview.luckyorange.com/article/290-how-to-use-text-scrambling
    quotes:
      - "Only Account Owners and Admins can activate text scrambling."
  - url: https://help-preview.luckyorange.com/article/341-how-to-adjust-visitor-ip-address-display-and-storage-settings
    quotes:
      - "How Account Owners and Admins can adjust this setting"
  - url: https://help-preview.luckyorange.com/article/340-how-to-require-visitor-consent-prior-to-tracking
    quotes:
      - "To enable the Require Consent setting, the Account Owner should"
  - url: https://help-preview.luckyorange.com/article/404-how-to-transfer-account-ownership
    quotes:
      - "an account owner is the person or email address who initially setup the account"
      - "it can only have one Owner"
  - url: https://help-preview.luckyorange.com/article/291-how-to-use-teams
    quotes:
      - "Teams can be created by account owners, admins and creators."
      - "If the team isn’t public-facing, the operators won’t be available to chat regardless of their permissions."
order: 1
---

Lucky Orange has four roles: Account Owner, Admin, Creator and Member. This is its own permission table, condensed.[^1]

| Can do | Owner | Admin | Creator | Member |
|---|---|---|---|---|
| View recordings, heatmaps, form analytics, funnels | Yes | Yes | Yes | Yes |
| Delete recordings, block visitors, save segments, chat | Yes | Yes | Yes | Yes |
| Create surveys, announcements, chat invites, funnels; manage teams | Yes | Yes | Yes | No |
| See the tracking code, team chat logs and ratings | Yes | Yes | No | No |
| Add members, change roles | Yes | Yes | No | No |
| Change site and account settings, billing | Yes | No | No | No |

Every role, including Member, can **delete session recordings**. Anyone you invite can remove the evidence of a bug or an incident.

You choose which sites a person can see when you invite them.[^2]

## Where the documentation disagrees

The article on adding members says an Admin can reach site settings, account settings and billing.[^2] The permission table says they cannot,[^1] and the billing article limits Plan & Billing to the Account Owner.[^3] The table was last updated in January 2022[^1] and the article on adding members in May 2026,[^2] so the table may be the one that is out of date. If an Admin needs one of those pages, test it with their login before you rely on it.

The privacy switches are split too. Owners and Admins can turn on text scrambling[^4] and the display of IP addresses,[^5] while the instructions for **Require Consent** name only the Account Owner.[^6]

## Account Owner

Each account has one owner, at first the person who created it.[^7] The role moves only when support [transfers ownership](doc:lucky-orange/admin/add-users#transfer-ownership).

## Teams

Owners, Admins and Creators can group members into teams. A team changes one permission: if it is not marked public-facing, its members are never available for chat, whatever their role.[^8]
