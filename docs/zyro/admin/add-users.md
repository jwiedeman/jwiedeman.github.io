---
title: Add and remove users
summary: Share a moved Zyro site from Hostinger's Account Sharing page, and remove access from the same list.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/1583777-how-to-share-access-to-your-account-at-hostinger/
    quotes:
      - "To grant access, click on your profile icon on the top right of Hostinger dashboard and click the Account Sharing button"
      - "on the Account Sharing page, click on the Give Access button"
      - "enter the user's email address"
      - "choose Admin or Collaborator"
      - "Choose Specific services to share only the services you select"
      - "Services you add later won't be shared with Specific services."
      - "Choose All services to share every service on your account, including services you add later."
      - "A confirmation email will be sent to the user; they must click on the link to be granted access to your account."
      - "If the new user does not have a Hostinger account yet, they will be prompted to create one"
      - "If the owner shared only a domain or email plan with you, you cannot access website files or hosting settings"
      - "To revoke any access to your account, click on ⋮ → Remove access next to the email address."
      - "Check your spam or junk folder first, since delivery can take up to 15 minutes."
      - "Ask the account owner to grant access again to resend the invitation email."
      - "The account appears under Accounts I have access to."
  - url: https://www.hostinger.com/support/10656950-hostinger-agency-hosting-plans-how-to-add-a-collaborator-to-my-website/
    quotes:
      - "go to Websites in the side menu, hover over the website you want to share access to, and click the team member icon"
      - "click on Send invite"
      - "Sites built with Hostinger AI Builder agentic mode support access sharing at the order level only, not per website."
order: 2
---

Users are added in the Hostinger dashboard, because that is where Zyro sites now live. Sharing covers a whole hosting plan, so read [how access works](doc:zyro/admin/access-overview) first if the plan holds more than one site.

## Add someone

1. Click your profile icon at the top right, then **Account Sharing**.[^1]
2. Click **Give Access** and enter the person's email address.[^1]
3. Choose **Collaborator** or **Admin**.[^1] [Roles and permissions](doc:zyro/admin/roles) explains the difference.
4. Choose **Specific services** and select the hosting plan. **All services** would also share everything you add later.[^1]
5. Click **Give Access**.[^1]

The person has to click the link in the confirmation email before anything is shared. Someone without a Hostinger account is asked to create one.[^1]

Share the hosting plan and not only the domain. A person given just a domain or an email plan cannot reach the website.[^1]

On an Agency plan you can share one site: open **Websites**, hover over the site, click the team member icon, enter the email address and choose **Send invite**. This does not work for a site built in the builder's AI chat ("agentic") mode.[^2]

## Remove someone

On the Account Sharing page, find the email address in the list of people with access and choose **⋮ → Remove access**.[^1]

This ends their Hostinger access only. If the person ever had your password, change it. Remove them from Google Analytics, Tag Manager and any other connected tool separately, and look through [the site's custom code](doc:zyro/setup/add-scripts) for tags you do not recognize.

## The invitation does not work

- **No email:** delivery can take up to 15 minutes, and it may land in spam. The owner can grant access again to resend it.[^1]
- **Accepted, but nothing to see:** sign in with the address that was invited, then open Account Sharing and look under **Accounts I have access to**.[^1]
