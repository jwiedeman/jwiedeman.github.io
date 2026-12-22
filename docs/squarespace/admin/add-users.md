---
title: Add and remove users
summary: The owner or an administrator invites people from Permissions & Ownership. Basic allows one contributor besides the owner; Core and above have no limit.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/206537287-Invite-a-contributor
    quotes:
      - "Only owners and administrators can invite contributors."
      - "Click Invite Contributor."
      - "Switch the toggles to turn on each permission the contributor needs. You can choose multiple permissions."
      - "Basic - One contributor (for a total of two, including the owner)."
      - "Trial sites - Up to 5 contributors. Remove contributors if you upgrade to a plan with a lower limit."
      - "copy the invitation link, and send it to them"
      - "click ... and click Cancel Invite"
      - "Legacy Business - Unlimited"
      - "if multiple contributors edit at the same time, their changes can overwrite each other"
  - url: https://support.squarespace.com/hc/en-us/articles/115010428047-Access-your-account-dashboard
    quotes:
      - "Permissions & Ownership panel - Click ..., then click Permissions."
  - url: https://support.squarespace.com/hc/en-us/articles/207273297-Editing-contributor-permissions
    quotes:
      - "Contributors can't edit their own permissions."
      - "Administrators can edit the permissions of any other contributor, including other administrators, except the owner."
  - url: https://support.squarespace.com/hc/en-us/articles/206537217
    quotes:
      - "Only owners and administrators can remove other contributors."
      - "Contributors won’t be notified when you remove them from your site."
      - "their login is turned into a basic author with the name Guest User"
      - "Click ..., then click Remove Contributor."
      - "Click ..., then click Remove Permissions."
      - "The Squarespace app doesn't save contributors without permissions."
      - "When you remove a Payments Manager, you’ll see a warning to transfer the role to another contributor"
  - url: https://support.squarespace.com/hc/en-us/articles/360001463487-Removing-yourself-as-a-contributor
    quotes:
      - "Click Remove Me, then click Remove to confirm."
      - "If you're the owner, transfer the site to a contributor"
      - "This deletes the site entirely and prevents all other contributors from accessing it."
order: 2
---

You need to be the owner or an administrator.[^1]

1. In the account dashboard, click **...** next to the site, then **Permissions**.[^2] This opens **Permissions & Ownership**.
2. Click **Invite Contributor** and enter the person's name and email address.
3. Switch on each permission they need. You can choose several; [roles](doc:squarespace/admin/roles) explains them.
4. Click **Invite**.[^1]

They get an email and sign in with their own Squarespace account, or create a free one. If the email does not arrive, click their name under **Invites Sent** and copy the invitation link. If you typed the wrong address, open the invitation there, click **...** and choose **Cancel Invite**, then send a new one.[^1]

## How many people

The limits come from Squarespace's invitation page.[^1]

| Plan | Contributors besides the owner |
|---|---|
| Basic, and the older Personal and Cover Page plans | 1 |
| Core, Plus, Advanced, and the older Business and Commerce plans | Unlimited |
| Trial | Up to 5. The page does not say whether the owner is one of them |

A trial with a full team does not fit on Basic. Remove people first or choose Core.[^1]

## Change someone's access

Click their name in **Permissions & Ownership**, change the switches and click **Save**. Nobody can change their own permissions, and administrators can change anyone's except the owner's.[^3]

## Remove someone

1. In **Permissions & Ownership**, click the person's name.
2. Click **...**, then **Remove Contributor**.
3. Click **Remove** to confirm.[^4]

They lose access and are not told. Their blog posts stay, but the author name becomes "Guest User" until you change it. If a warning says the person is the Payments Manager, stop and [move that role first](doc:squarespace/admin/access-overview#hand-over-a-site), or you may lose access to the payments account.[^4]

To shut someone out for a while, choose **Remove Permissions** instead. You can switch permissions back on later. Do this on a computer: the mobile app does not keep a contributor who has no permissions, so there it is a permanent removal.[^4]

To leave a site yourself, click **...** next to it in the account dashboard, then **Remove Me**. An owner has to [transfer the site](doc:squarespace/admin/access-overview#hand-over-a-site) first. Do not click **Delete**, which may be in the same menu and deletes the site for everybody.[^5]

## Two people editing at once

Contributors can work at the same time, but their changes can overwrite each other.[^1] Agree on who edits which page.
