---
title: How access works
summary: A user needs both a seat, which decides the tools they can reach, and permissions, which decide what they can do there. Employees of HubSpot Solutions Partners get a free seat.
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/account-management/manage-seats
    quotes:
      - "seats determine which tools a user can access based on your subscription, while permissions define the specific actions they can take"
      - "These seats are free and unlimited for Starter, Professional, and Enterprise subscriptions."
      - "Users with a View-Only Seat can't save reports, edit records, change settings, manage tools, create or edit content or be assigned Super Admin access."
      - "Core Seat: provides access to core features and tools in the subscription services you've purchased."
      - "Partner Seat: a free seat that gives eligible HubSpot Solutions Partners employees access to all features in a client's account."
      - "Developer Seat: a free seat that provides access only to the developer platform."
      - "Developer Seats can't be combined with another seat or Super Admin permissions."
      - "The seats-based pricing model only applies to new accounts and subscriptions created after March 5, 2024."
      - "changing a user's seat doesn't automatically change their permissions"
  - url: https://knowledge.hubspot.com/partner-tools/grant-partner-admin-access-to-partner-employees
    quotes:
      - "Click on the access link, then click Approve."
      - "Add or remove Super Admins."
      - "Make changes to your billing settings."
      - "Manage Sensitive Data."
      - "You must assign a partner employee a Partner Seat before you can make them a Partner Admin."
  - url: https://knowledge.hubspot.com/partner-tools/manage-partner-employee-access-to-client-accounts
    quotes:
      - "In your Partner account, navigate to Partner > Client Access Manager."
      - "As a Partner Admin, you can add employees to client accounts directly from your partner account."
      - "there must be at least one Super Admin in the client account"
  - url: https://knowledge.hubspot.com/partner-tools/assign-the-partner-seat-to-partner-and-provider-employees
    quotes:
      - "Have a partner employee email domain that matches the domain in the partner account."
      - "This option will not appear if all requirements aren't met."
  - url: https://knowledge.hubspot.com/account-security/set-up-two-factor-authentication-for-your-hubspot-login
    quotes:
      - "2FA is required for all users logging in with a username and password"
      - "If you're logging in with a third-party provider such as Google or Microsoft, you will not be automatically prompted to set up 2FA."
      - "Accounts using HubSpot's free tools can choose whether to require 2FA."
  - url: https://knowledge.hubspot.com/account-security/set-up-single-sign-on-sso
    quotes:
      - "Content Hub Professional, Enterprise"
      - "It's recommended to exclude at least one Super Admin. In the event your identity provider is down"
  - url: https://knowledge.hubspot.com/account-management/view-and-export-account-activity-history
    quotes:
      - "Content Hub Starter, Professional, Enterprise Use audit logs to review, filter, and export a record of user actions"
      - "In the left panel, under Account Management, click Audit Log."
      - "All Logs: all log categories within the last 30 days."
      - "users in a Starter or Professional account will be able to filter by Login or Security Activity. Users in an Enterprise account will be able to filter by further categories including Approval, Content, Workflows, and more."
      - "Super Admin permissions are required to view and export audit logs."
  - url: https://knowledge.hubspot.com/website-pages/restore-a-previous-version-of-content
    quotes:
      - "In the editor, click the View dropdown menu and select Version history."
      - "Restored content will appear as a draft, and must be reviewed and published."
order: 1
---

There is no separate login for the website. The CMS uses the same users as the rest of the HubSpot account, and two things decide what each of them can do: the seat opens tools according to your subscription, and permissions decide the actions inside them.[^1] When someone cannot do something, check both. Changing a seat does not change the permissions.[^1]

## Seats

| Seat | Cost | For the website |
|---|---|---|
| View-Only | Free and unlimited on paid plans | Cannot create or edit content or change settings |
| Core | Paid | The normal seat for editors |
| Partner | Free | For employees of a HubSpot Solutions Partner agency |
| Developer | Free | The developer platform only. It cannot be combined with another seat or with Super Admin |

All of this is from HubSpot's seat guide.[^1] Accounts created before March 5, 2024 that have not moved to seat-based pricing do not have this model.[^1]

Permissions are covered in [roles and permissions](doc:hubspot-cms/admin/roles), and invitations and removal in [add and remove users](doc:hubspot-cms/admin/add-users).

## Give an agency access

If the agency is a HubSpot Solutions Partner, do not buy its staff Core seats or make them Super Admins. Ask for an access link instead. The agency copies it from **Partner > Client Access Manager** in its own account,[^3] and you open it and click **Approve**.[^2]

That person becomes a Partner Admin, who can manage most of the account but cannot add or remove Super Admins, change billing or manage Sensitive Data.[^2] They can also add colleagues to your account from their side.[^3] Look over your user list now and then.

The Partner seat is offered only if the person's email domain matches the one in the partner account.[^4] If the option is missing, that is the first thing to check. Agencies outside the partner program, and freelancers, need an ordinary seat.

Keep at least one Super Admin of your own. If the only one is an agency employee, they cannot step down to Partner Admin.[^3]

## Sign-in rules

On all paid plans, two-factor authentication is mandatory for anyone who signs in with a password, and it cannot be turned off. People who sign in through Google or Microsoft are not asked to set it up. Free accounts can choose.[^5] If you require single sign-on, which needs a Professional or Enterprise plan, exclude at least one Super Admin from the rule, as HubSpot recommends, so that someone can get in while the identity provider is down.[^6]

## See who did what

On paid plans, Super Admins can open **Settings > Account Management > Audit Log**, which shows the last 30 days. On Starter and Professional you can filter by logins and security activity. The filter for content changes is on Enterprise.[^7]

To see how a single page changed, there is a quicker way on any plan: open it in the editor and choose **View > Version history**. Restoring an old version creates a draft, which you still have to publish.[^8]
