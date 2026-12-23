---
title: Add and remove users
summary: Invite people to one site at a time in the Team app, and remove them with the x beside their name. Shoppers and members are kept separately, in the Customers app.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732716-team-app
    quotes:
      - "Your team members will receive an email with instructions on how to join the crew."
      - "Using the controllers on the right, you can add more team members and change their roles."
      - "you can remove them by clicking the Close icon (x)"
      - "The members will receive an email that the website collaboration has concluded."
      - "The Team App is not available on a Free Website Plan"
      - "They have access to the Team app but with a restriction of inviting new members to the team."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/my-sites
    quotes:
      - "You'll find your websites grouped in two tabs: My Sites and Invited, based on your role."
      - "The option to Leave is available for Invited sites only."
      - "you'll no longer have access to the website's Edit Mode"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/customers-app
    quotes:
      - "change the status from Pending to Active"
      - "This will verify your customer's account, and then they can log in."
      - "To manually change a user's information, select 'Edit,' located next to 'Trash.'"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/user-account
    quotes:
      - "for our Pro Website, Pro Shop and Unlimited subscribers"
      - "Adjust User Groups and User status from Customer Settings."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701749499-users
    quotes:
      - "To remove the user from your workspace and database, simply click the 'Trash' icon."
      - "By blocking the user, you will turn all the websites he is the last owner of to expired."
      - "opt for the 'Edit Attached' button to be able to edit the User's roles on that website"
  - url: https://www.ucraft.net/pricing
    quotes:
      - "Invite Team Members RSS Feed Membership Functionality 20+ Integrations eCommerce Number of Products : 15"
      - "Google & Custom Fonts Invite Team Members eCommerce Data management Basic Shop"
order: 2
---

## Add someone

1. In the site's dashboard, open the **Team** app. It is not available on the free plan.[^1]
2. Use the controls on the right to add the person and choose a [role](doc:ucraft/admin/roles).[^1]

They get an email that explains how to join.[^1] The site then appears in their account under **My Sites**, on the **Invited** tab.[^2] The invitation belongs to that site, so repeat it for each site they work on.

A Marketer can open the Team app but cannot invite anyone.[^1] Ucraft's help gives no limit on the number of team members.

## Change or remove someone

Change the role with the same controls. To remove a person, click the **x** next to them. Ucraft emails them that the collaboration has ended,[^1] so tell them first.

People can also remove themselves: **My Sites → Invited**, then **Leave** on the site. They lose the editor at once.[^2]

Before you remove an agency, check three things the Team app does not show:

- Who is an Owner. Keep at least one Owner account inside your own company.
- Which scripts they added in [Code Injection](doc:ucraft/setup/add-scripts). Removing the person does not remove a tag that reports to their analytics account.
- Who controls the domain, if it was bought through somebody else's account.

## Members and shoppers

People who register on your website are not team members. They are in the dashboard's **Customers** app, and they come in through the User Account element, which Ucraft offers on Pro Website, Pro Shop and Unlimited.[^4] Pro Website is an old plan name. The current price list shows membership from Basic Shop upward and leaves it out of the Website plan.[^6]

If a new member cannot log in, their status is probably **Pending**. Edit the person in the Customers app and change it to **Active**.[^3] New accounts can be given a status in the element's Customer Settings.[^4]

## On your own white-label platform

A PAYGO workspace has a **Users** section for everyone who signed up on your platform. Two of its controls do more than they seem to:[^5]

- **Blocked** also expires every website where that person is the last owner. Add another owner first if the site should stay up.
- The **Trash** icon deletes the user from the workspace and its database.

To change somebody's role on one website, open the user, go to **Sites** and choose **Edit Attached**.[^5]
