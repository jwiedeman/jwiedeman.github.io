---
title: Roles and permissions
summary: Voog has two roles. Owners can do everything. Editors manage content but not domains or billing.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/setting-up-your-account/other-people-who-can-edit-your-website
    quotes:
      - 'Owner is able to manage the site globally — there are no limits for them.'
      - 'Editors can manage content, but access to some settings is limited (e.g. domain settings, site subscription and billing information).'
      - 'Every user added to your site will have either the editor or the owner status.'
      - 'the owner role can only be assigned to a user who is also an owner. If you want to give an editor owner rights'
      - 'From the drop-down menu that opens select Make editor.'
      - 'You can see all users and their roles by clicking Team > People.'
  - url: https://www.voog.com/developers/api/resources/people
    quotes:
      - "Authenticated users cannot update their owner status. Editors cannot update owner status of other people."
      - 'People with owner: true status can delete any other person.'
      - 'People with owner: false status can only delete people with owner: false status.'
      - "If user is the only person with owner: true status, then the user cannot delete themselves."
  - url: https://www.voog.com/developers/api
    quotes:
      - 'Passing the token scope check does not bypass user permissions or endpoint-specific access rules.'
      - 'Personal API tokens are generated in the admin interface'
order: 3
---

Everyone on a Voog site is either an owner or an editor. There is no third role.[^1]

| | Owner | Editor |
|---|---|---|
| Edit content | Yes | Yes[^1] |
| Domain settings, subscription and billing | Yes | Limited[^1] |
| Make someone an owner or an editor | Yes | No[^2] |
| Delete people | Anyone | Other editors only[^2] |

Two of these surprise people. A site can have several owners, and each of them can delete the others. An editor cannot touch an owner, but can delete another editor.[^2] Those deletion rules come from Voog's API reference. The help page does not mention them.

## What Voog does not spell out

Voog gives domains, subscription and billing as examples of what is closed to editors, not as a full list.[^1] It does not say whether an editor can reach the header code under [[fact:voog#code_path]] or the template editor. Code in either place runs for every visitor, so log in with a spare editor account and look before you invite someone you would not trust with it.

We also found no documented way to limit an editor to one language or one page. Assume a translator can edit the whole site.

## Change a role

Open **[[fact:voog#people_path]]**, click the three dots on the person's row, and choose **Make owner** or **Make editor**. Only an owner can appoint an owner.[^1] You cannot change your own owner status, so stepping down takes a second owner.[^2]

Keep at least two owners. The last one cannot delete their own account,[^2] and if that person disappears nobody else on the site can appoint a replacement.

## API tokens

A personal token belongs to one person,[^3] and Voog still applies that user's permissions to each request.[^3] An integration that must manage owners needs a token from an owner. [Add and remove users](doc:voog/admin/add-users#remove-someone) covers what to do with tokens when someone leaves.
