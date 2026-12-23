---
title: Add and remove users
summary: "Invite people under Settings > Administration panel > Users and send them the link yourself. Before you remove someone, replace the admin tokens they own."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.strapi.io/cms/features/rbac
    quotes:
      - 'Click on the Invite new user button.'
      - 'it is the URL to send the new administrator for them to log in for the first time to your Strapi application'
      - 'The administrator invitation URL is accessible from the administrator''s account until it has been activated.'
      - 'Click on TRUE to activate the administrator''s account.'
      - 'Path to use the feature: Settings > Administration panel > Users'
      - 'The Invite new user button is disabled while the limit is reached or exceeded.'
      - 'select one or more accounts by ticking the boxes on the left side of the accounts'' records then click on the Delete button above the table'
      - '"Create (invite)" - allows you to create administrator accounts'
  - url: https://docs.strapi.io/cms/cli
    quotes:
      - 'strapi admin:create-user --firstname=Kai --lastname=Doe --email=chef@strapi.io --password=Gourmet1234'
      - 'strapi admin:reset-user-password --email=chef@strapi.io --password=Gourmet1234'
      - 'when the --email option is passed, the account is deleted without confirmation'
      - 'Interactive commands such as strapi admin:create-user don''t display prompts with npm.'
      - 'Displays a table listing all administrator accounts, including their ID, email, first and last name, active status, blocked status, and assigned roles.'
  - url: https://docs.strapi.io/cms/features/admin-tokens
    quotes:
      - 'If the token owner''s account is deleted, all Admin tokens owned by that user are automatically deleted along with their associated permissions. There is no recovery path.'
      - 'any request authenticated with that owner''s Admin token is rejected. The token itself is not deleted.'
      - 'The Admin Tokens page displays an Owner column'
      - 'Rotate and replace Admin tokens before offboarding a team member who owns them.'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/admin/server/src/strategies/admin.ts
    quotes:
      - 'if (!user || !(user.isActive === true)) { return { authenticated: false }; }'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/admin/server/src/services/user.ts
    quotes:
      - 'You must have at least one user with super admin role.'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/admin/server/src/controllers/user.ts
    quotes:
      - 'You cannot delete your own user'
  - url: https://support.strapi.io/articles/6369876154-how-seats-work-when-upgrading-to-a-paid-strapi-plan
    quotes:
      - 'If your project has more active users than seats, any users beyond the limit are automatically deactivated'
      - 'A seat represents one active Admin Panel user'
      - 'Growth includes 3 seats by default'
  - url: https://docs.strapi.io/cms/billing-portal
    quotes:
      - 'your Strapi CMS instance checks for license updates on startup and every 12 hours'
      - 'A user is one email address per project, whatever the environment'
      - 'only Growth subscriptions can be managed directly there'
      - 'To make changes to your Enterprise plan, contact sales.'
  - url: https://docs.strapi.io/cms/features/sso
    quotes:
      - 'CMS Enterprise plan, or SSO add-on with the CMS Growth plan'
      - 'automatic creation of a new Strapi administrator when an SSO login does not match an existing Strapi administrator account'
  - url: https://docs.strapi.io/cms/features/users-permissions
    quotes:
      - 'Click on the Create new entry button in the top right corner.'
      - 'Go to the User collection type in the Content Manager.'
      - '(optional) Click ON to block the account of the end user, to prevent them to access content.'
  - url: https://docs.strapi.io/cms/features/api-tokens
    quotes:
      - 'API tokens can be helpful to give access to people or applications without managing a user account'
order: 2
---

This page is about people who log in to the admin panel. Members of your public site are [a different kind of user](doc:strapi/admin/access-overview), handled at the end.

## Invite someone

You need a role with the "Create (invite)" permission for users.[^1]

1. Go to **[[fact:strapi#admin_users_path]]** and click **Invite new user**.[^1]
2. Enter the name and email, and choose at least one [role](doc:strapi/admin/roles).
3. Click **Invite user**. Strapi shows a link at the top of the window.[^1]
4. Copy the link and send it to the person. They use it to log in for the first time.

**Step 4 is yours to do.** The account stays inactive until the person has used the link. If the link gets lost, open the inactive account again, where it stays available until activation.[^1] Treat it like a password: whoever opens it first owns the account.

## The invite button is disabled

On a paid license this means that all seats are taken.[^1] A seat is one active admin user,[^7] and the same email address counts once across development, staging and production.[^8] On Growth, buy seats in the billing portal. On Enterprise, ask Strapi's sales team.[^8] Or deactivate someone. New Growth seats can take up to 12 hours to appear, unless you restart Strapi.[^8]

**Count your users before upgrading from the free plan to Growth.** Growth starts with 3 seats, and Strapi deactivates every active user above the limit.[^7]

## Create or rescue an account from the server

With access to the project's files, the command line works when nobody can log in:[^2]

```bash
npx strapi admin:list-users
npx strapi admin:create-user --firstname=Ana --email=ana@example.com --password='Str0ngPassword'
npx strapi admin:reset-user-password --email=ana@example.com --password='N3wPassword'
```

Pass the values as options. Under npm, the interactive version shows no prompts.[^2] These examples follow Strapi's reference and were not run against a live project.

## Remove someone

1. Go to **Settings > Administration Panel > Admin Tokens** and look at the **Owner** column.[^3] If a deployment script or an AI agent uses a token of this person, replace it now. Deactivating the owner stops the token, and deleting the owner deletes it for good.[^3] If the person must be locked out at once, do step 2 first and accept the interruption.
2. Open the person's account and set **Active** to FALSE. Strapi checks this on every request, so an open session stops working at once.[^4] An inactive account frees its seat.[^7]
3. Regenerate any [API token](doc:strapi/admin/access-overview#open-content-to-the-site) the person could have copied. API tokens belong to the project and not to a user account,[^11] so removing the person does not cancel them.
4. Delete the account once nothing depends on it. Tick one or more accounts in the list and click **Delete**.[^1]

You cannot delete yourself,[^6] and Strapi refuses to remove the last Super Admin.[^5] On the command line, `admin:delete-user` with `--email` deletes without asking.[^2]

## Single sign-on

SSO needs the Enterprise plan, or an add-on to Growth. With **Auto-registration** on, anyone who can log in through your identity provider gets a Strapi account with the default role.[^9] Set that default to a role with few rights.

## Members of your site

End users are entries of the **User** collection type in the Content Manager. Add one with **Create new entry**, or set **Blocked** to ON to shut one out without deleting it.[^10]
