---
title: How access works
summary: People get a role in the dashboard, and applications use two shared API tokens. The read token also opens drafts, so handle it with care.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/support/account-management/account-ownership
    quotes:
      - "Only one account owner exists per account"
      - "The owner has all Admin privileges plus billing access"
      - "Ownership can only be transferred by ButterCMS support"
  - url: https://buttercms.com/docs/create-content/collaborating-with-teams/team-management
    quotes:
      - "ButterCMS does not have environment-level permission restrictions for users at this time"
      - "roles can be updated on a per-environment basis"
      - "Normal admins can manage users and content for only those"
      - "grant the multisite admin role"
      - "How the user signs in. Only shown to admins"
  - url: https://buttercms.com/docs/create-content/localization/locale-based-permissions
    quotes:
      - "User can only edit/create content in permitted locales"
      - "API access is not affected (controlled separately via tokens)"
  - url: https://buttercms.com/docs/create-content/authentication/api-tokens
    quotes:
      - "The add-on is available on Advanced and Professional plans, not on Basic"
      - "Admins can limit the Write API token to a list of IP addresses."
      - "The list applies only to the Write API token, not to the Read API token."
      - "Resetting invalidates the existing token, so update every application that uses it."
      - "Never expose tokens in client-side code"
  - url: https://buttercms.com/docs/api/concepts/authentication-api-tokens
    quotes:
      - "This token is safe to use in client-side code and public applications."
      - "to rotate a Write token"
      - "Used for creating, updating, and deleting content."
  - url: https://buttercms.com/docs/api-reference/pages/get-a-single-page
    quotes:
      - "Set to 1 to return the latest draft version of a page."
  - url: https://buttercms.com/docs/support/account-management/account-settings
    quotes:
      - "The account settings menu is for organization wide settings"
      - "API token access"
      - "whether author email addresses are included in Blog API responses"
  - url: https://buttercms.com/docs/create-content/authentication/single-sign-on
    quotes:
      - "SSO is available on ButterCMS Enterprise plans only."
      - "it automatically applies to all users within that organization"
      - "We do not support user auto-provisioning for security reasons."
  - url: https://buttercms.com/docs/create-content/authentication/multi-factor-authentication
    quotes:
      - "Admins can check which team members have set up MFA in the"
  - url: https://buttercms.com/pricing/
    quotes:
      - "Custom write limit"
      - "Available add-ons: Single sign-on"
  - url: https://buttercms.com/docs/api-reference/blog-posts/retrieve-single-post.md
    quotes:
      - "Include author email addresses in Blog API responses"
  - url: https://buttercms.com/docs/create-content/collaborating-with-teams/default-roles
    quotes:
      - "Who need access to billing and account settings"
      - "Manage billing"
order: 1
---

ButterCMS has two separate kinds of access. People sign in to the dashboard and have a [role](doc:buttercms/admin/roles). Applications use an API token, which belongs to the account and not to a person.[^7] Removing someone therefore leaves you with a token they may have copied.

## The account owner

Each account has one owner, with admin rights plus billing. Only ButterCMS support can transfer ownership.[^1] The table of [roles](doc:buttercms/admin/roles) says that every admin can manage billing,[^12] so do not count on billing being hidden from other admins. Do it before that person leaves. If an agency opened the account for you, ask who the owner is.

## Sites, environments and languages

- **Sites.** On a multi-site account, an ordinary admin manages only the sites they are assigned to. A multisite admin manages all of them, and can give that role to others.[^2]
- **Environments.** You cannot keep a person out of one environment. Anyone with access to a site has access to every environment in it, although their role can be changed for each environment separately.[^2]
- **Languages.** A user can be limited to certain locales. This restricts what they see and edit in the dashboard, not what the API returns.[^3]

## The two API tokens

Both are at **[[fact:buttercms#token_path]]**.

| | Read token | Write token |
|---|---|---|
| Can do | Fetch content | Create, update and delete content[^5] |
| Available on | All plans | Advanced and Professional as a paid add-on,[^4] and Enterprise[^10] |
| Can be tied to IP addresses | No[^4] | Yes, with **Allowed IP addresses**[^4] |
| To replace it | **Reset API Token**, which stops the old one at once[^4] | Ask support[^5] |

Butter gives conflicting advice about the read token. One page says it is safe in browser code,[^5] and another says never to put a token there.[^4] Keep it on the server. A page request that adds `preview=1` gets the latest draft,[^6] so whoever has the token can read pages you have not announced.

Check the blog response too. It includes authors' email addresses only if **Include author email addresses in Blog API responses** is on, under **Settings → General**.[^11] Leave that off unless your site prints them.

## Signing in

Admins can see who uses multi-factor authentication in the **Authentication** column of the **Users** page.[^9]

Single sign-on is for Enterprise plans only,[^8] where the pricing page lists it as an add-on.[^10] Once on, it applies to everybody, so an outside contractor needs an account with your identity provider. Users are not created automatically, and each still has to be [invited](doc:buttercms/admin/add-users).[^8]
