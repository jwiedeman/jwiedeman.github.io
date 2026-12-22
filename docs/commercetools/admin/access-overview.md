---
title: How access works
summary: People get into the Merchant Center through Teams, and software gets into the APIs through API Clients. The two are managed separately, so deal with both when someone leaves.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.commercetools.com/merchant-center/user-permissions
    quotes:
      - 'The Merchant Center grants permissions based on a user''s Team.'
      - 'permissions are additive and the user receives all the permissions granted to them by all Teams that they belong to'
      - 'Permissions are assigned to a specific Project in an Organization, and not to all Projects.'
      - 'View and edit permissions: members of a Team can view, edit, and delete.'
      - 'For example, the Orders permission grants access to several APIs such as Customers, Payments, States, and Discount Codes.'
      - 'you can control which members of a Team can create API Clients and use the API Playgrounds and GraphQL Explorer'
  - url: https://docs.commercetools.com/merchant-center/administrators-team
    quotes:
      - 'You cannot modify the permissions of the Administrators Team.'
      - 'We strongly recommend that you add at least one other user to the Administrator Team immediately after creating an Organization.'
      - 'General permissions override conditional permissions.'
      - 'Permission settings are saved as you edit them.'
      - 'In the Permissions tab, from the Select Project list, select a Project for which you want to set permissions.'
      - 'Create, modify, and delete a Team in an Organization'
      - 'Manage users in a Team, including the Administrators Team'
      - 'You can set conditional permissions only for the following entities:'
      - 'grant a view-only or view and edit permissions to specific subsets of data (associated to Stores)'
  - url: https://docs.commercetools.com/merchant-center/organizations-teams-projects
    quotes:
      - 'Click the profile icon, and then select Manage organizations & teams.'
      - 'You can only see the Organizations in which you are a member of the Administrators Team.'
      - 'On the Teams page, click Invite members.'
      - 'A sign-up link is sent to the invited users.'
      - 'On the Teams page, click the delete icon next to the user.'
      - 'Click Remove member in the dialog.'
      - 'You must remove deleted users from all Teams in an Organization to remove user access to the Organization''s data.'
      - 'On the Teams tab, click Export members (CSV).'
      - 'The data includes users'' names, email addresses, assigned Teams, and last login date.'
  - url: https://docs.commercetools.com/administration-and-configuration/identity-overview
    quotes:
      - 'In late 2025, we began migrating our business tools to use Identity for authentication, starting with Studio and Merchant Center.'
      - 'You can configure MFA in Identity only if you sign in with a password. If you use single sign-on (SSO), configure MFA through your identity provider.'
  - url: https://docs.commercetools.com/docs/identity/enterprise-sso/overview
    quotes:
      - 'Restricting or removing a user in your IAM provider does not automatically adjust their Merchant Center permissions.'
      - 'Password-based sign-in to Identity is not possible for those users.'
      - 'Enterprise SSO relies on verified email domains.'
  - url: https://docs.commercetools.com/docs/identity/enterprise-sso/initial-setup
    quotes:
      - 'your commercetools CSM will create an SSO Organization on behalf of your company'
  - url: https://docs.commercetools.com/merchant-center/developer-settings
    quotes:
      - 'In the Merchant Center main menu, go to Settings > Developer settings.'
      - 'You can set scopes only when creating an API Client.'
      - 'The Merchant Center displays an API Client''s credentials only once.'
      - 'Exercise caution as it is possible to delete an API Client that is in use.'
      - 'you can duplicate the API Client'
      - 'If needed, add scopes for specific Stores in your Project.'
      - 'the client can only view and edit orders in the Germany store'
  - url: https://docs.commercetools.com/api/scopes
    quotes:
      - 'grants permission to use all APIs in a Project, except API Clients.'
      - 'Do not use in production; instead, create an API Client and only specify the scopes that your application requires.'
      - 'grants permission to view published Product Projections in a Project.'
  - url: https://docs.commercetools.com/api/projects/api-clients
    quotes:
      - 'Date of the last day this APIClient was used to obtain an access token.'
      - 'Once you create an API Client, you cannot change it.'
  - url: https://docs.commercetools.com/merchant-center/change-history
    quotes:
      - 'Basic: tracks changes to supported entities originating from Merchant Center (after 15 March 2021) and stores them for 1 year'
      - 'Premium: tracks changes to supported entities originating from Merchant Center and the commerce platform APIs (after 15 March 2021) and stores them for 3 years'
      - 'Extended tracking with Audit Log Premium begins only after the premium license is activated.'
      - 'it does not track read requests made to entities'
      - 'To view the record of changes, go to Audit log > Change history.'
order: 1
---

A person's rights come from the **Teams** they belong to.[^1] An application's rights come from the **scopes** of its API Client. Neither affects the other, so offboarding a developer takes two steps: remove the person, then replace any key they knew.

## People

An Organization holds Projects and Teams. Permissions are set per Team and per Project, and a person in several Teams gets the sum of them all.[^1] To restrict someone, check every Team they are in.

- **View** permissions are read-only. **View and edit** also allows deleting.[^1]
- Permissions follow a job, not a table. The Orders permission also opens customer and payment data.[^1]
- Members of the **Administrators** Team manage Projects, Teams and users. That Team's permissions cannot be reduced, so keep it small, but have at least two members.[^2]

### Add a person

You must be in the Administrators Team, or the Organization does not appear.[^3]

1. Open **[[fact:commercetools#teams_path]]**.
2. Select the Organization, then the Team.
3. Click **Invite members**, enter the email address and click **Add member**. New users get a sign-up link.[^3]

To change what a Team can do, open its **Permissions** tab and pick the Project first. Changes save as you make them; there is no save button to catch a mistake.[^2]

To limit a Team to certain Stores, add a condition to the permission. Only some data supports this: business units, cart discounts, customers, orders, products, product selections, quotes and shopping lists. Turn off the general version of the same permission, because the general one wins.[^2]

### Remove a person

On each Team they belong to, click the delete icon next to their name, then **Remove member**. Access ends only when they are out of every Team in the Organization.[^3]

To find people who should no longer be there, open the Organization and click **Export members (CSV)** on the **Teams** tab. The file lists each member's Teams and last login.[^3]

## Sign-in, MFA and SSO

Merchant Center logins have been moving to a separate account called **Identity** since late 2025. People who sign in with a password set up MFA there. With single sign-on, MFA is your identity provider's job.[^4]

Single sign-on works by email domain, and people on that domain can no longer use a password.[^5] You cannot switch it on alone: your commercetools customer success manager has to create the SSO organization first.[^6]

Single sign-on checks who someone is, not what they may do. Disabling a person at your identity provider leaves their Merchant Center permissions in place, so remove them from their Teams as well.[^5]

## API Clients

Create them in **[[fact:commercetools#developer_settings_path]]**. The secret is shown once, and scopes cannot be changed afterward.[^7] To add or drop a scope, create a new client, move the application over and delete the old one.

- Give each application its own client. A shared one cannot be replaced without breaking everything that uses it.
- Avoid `manage_project`. It reaches nearly every API in the Project, and commercetools says not to use it in production.[^8]
- A page that only shows products needs `view_published_products`.[^8]
- A client can be limited to certain Stores.[^7]
- Before deleting a client, check `lastUsedAt` through the API. It is the last day the client fetched a token, so a client still using an older token can look idle.[^9] The Merchant Center lets you delete one that is still in use.[^7]

In the Merchant Center, the **Developer settings** permission decides who can create clients.[^1] Treat it as an administrator right. The documentation describes no link between a client and the person who made it, so assume its key keeps working after they leave.

## See who changed what

**Audit log > Change history** records changes, not views. The basic version covers changes made in the Merchant Center and keeps them for a year. Changes made through the APIs appear only in the paid Premium version, which keeps them for three years and starts recording only once the license is active.[^10]
