---
title: Remove a user
summary: In Admin, open Access management, tick the person and click Remove. Do it at account level, then check the linked products that give access of their own.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9305788
    quotes:
      - "Use the search box at the top of the list to find the user you want."
      - "Select the check box for each user you want to delete, then click REMOVE."
      - "You can delete users or user groups only at the account level."
      - "you need to have the Administrator role at the account level"
      - "if you are the last user who has the Administrator role, you cannot delete yourself"
      - "If you remove a user from a source property, that user is also removed from its subproperties."
      - "Click Members, then click +"
      - "Use the same procedure to remove users from the group"
  - url: https://support.google.com/analytics/answer/9305587
    quotes:
      - "In Admin, under Account, click Account access management."
      - "roles and data restrictions that a member is assigned via other resources (like the organization, a user group, or an account that includes the current property)"
      - "Firebase project users are automatically granted Analytics roles when you link a Firebase project to an Analytics property"
      - "Google Ads users are automatically granted Analytics roles when you link a Google Ads account to an Analytics property."
  - url: https://support.google.com/analytics/answer/7579450
    quotes:
      - "An exploration can only be deleted by the user who created the exploration."
      - "Shared explorations can be viewed, but not edited, by anyone who has the Viewer role to the property."
      - "You must duplicate or copy a shared exploration in order to edit it."
      - "When you first create an exploration, only you can see it."
  - url: https://support.google.com/analytics/answer/9358801
    quotes:
      - "you can use BigQuery ACLs to manage permissions on projects and datasets"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events?client_type=gtag
    quotes:
      - "allows unauthorized parties to send arbitrary or spam data to your Google Analytics property"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "you're able to revoke api_secrets"
order: 4
---

1. Go to **Admin → Account access management**.[^2] You must be an Administrator on the account.[^1]
2. Search for the person's email.
3. Select the box beside them and click **Remove**.[^1]

Check **Property access management** as well if they were added to one property only. Google's help page contradicts itself here: its steps offer both levels, but it also says users can be deleted only at account level.[^1]

Removing someone from a 360 source property also removes them from its subproperties. The last Administrator cannot remove themselves.[^1]

## If they still have access

A role can also come from a user group or the organization.[^2] Open the group's organization details and click **Members** to check membership.[^1] If the person still needs the group for another property, review the group's grants before removing them.

Distinguish opening the GA4 property from using Analytics features inside another product. Check [Google Ads and Firebase access](doc:google-analytics/admin/roles#access-you-did-not-give-directly) if the person still works in a linked account.

## When someone leaves the company

- Before removing them, have them share any explorations you need, then make your own copy. An exploration is private until shared, others cannot edit it, and only its creator can delete it.[^3]
- Remove them from linked **Google Ads** accounts and **Firebase** projects. Users there are given GA4 roles automatically.[^2]
- Remove them from the **BigQuery** project. Access to exported data is managed there, not in GA4.[^4]
- [Remove them from Google Tag Manager](doc:google-tag-manager/admin/remove-users), where they could still change the tag.
- If they knew a [Measurement Protocol secret](doc:google-analytics/setup/measurement-protocol), create a new one, switch your server to it, then revoke the old one.[^6] Anyone who has it can send false data to your property.[^5]
- Check that at least two Administrators remain.
