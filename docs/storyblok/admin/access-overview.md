---
title: How access works
summary: People get in through an organization and separately through each space; websites and scripts get in with tokens.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/manuals/organizations
    quotes:
      - "Being part of an organization, whether as a member or an admin, does not automatically grant access to its spaces."
      - "Member: to create and edit content in spaces they've been invited to"
      - "Admin: to manage organization-level settings, users, and billing"
      - "organization admins can view every space in the organization but cannot enter or interact with a space they have not been added to"
      - "Allow MCP access is on by default and applies to all spaces the organization owns."
      - "Only organization owners and admins can change this setting."
      - "By default, user authentication expires after seven days."
  - url: https://www.storyblok.com/docs/concepts/access-tokens
    quotes:
      - "select the space and open Settings → Access Tokens"
      - "Public: access published content using the Content Delivery API. Use this token in production frontends."
      - "Preview: access draft and published content using the Content Delivery API."
      - "Asset: access private assets using the Content Delivery API."
      - "Release: access content associated with a specific release. Requires the Releases app."
      - "My account → Account settings → Personal access tokens"
      - "Theme: access a theme for use by the Storyblok rendering service (deprecated)."
      - "The personal access token is account-specific."
      - "All spaces is the default, and grants access to all the spaces you own."
      - "After you generate the token, you can only rename it; other settings are read-only."
      - "This is the only occasion you can view it"
  - url: https://www.storyblok.com/mp/sunset-unscoped-personal-access-tokens
    quotes:
      - "On December 7, 2026, Storyblok revokes all remaining legacy unscoped tokens. This hard cutoff applies regardless of each token’s expiration date."
      - "the new PATs are prefixed with sb_pat_"
  - url: https://www.storyblok.com/docs/manuals/account
    quotes:
      - "If you log in to Storyblok using GitHub, two-factor authentication will not be enforced."
  - url: https://www.storyblok.com/pricing
    quotes:
      - "Forced 2FA --- Not available --- Not available --- Not available Yes Yes"
      - "2 Factor Authentication (2FA) Yes Yes Yes Yes Yes"
  - url: https://www.storyblok.com/docs/concepts/roles
    quotes:
      - "Each space includes default roles with predefined permissions that you can’t change"
      - "Space owners and admins can also create custom roles"
order: 1
---

Storyblok has two separate memberships. Belonging to an organization does not let you into its spaces, not even as an organization admin.[^1] Someone has to add you to each space, with a [space role](doc:storyblok/admin/roles).

## Organization or space

| Level | Roles | Controls |
|---|---|---|
| Organization | Member, Admin | Organization settings, users and billing (Admin); working in spaces they were invited to (Member)[^1] |
| Space | Owner, Admin, Editor, custom roles | Content, users and settings of [one space](doc:storyblok/admin/roles)[^6] |

An organization admin sees every space in the list but cannot enter one they were not added to.[^1] This surprises people when the only space admin leaves, so give each space a second admin. [Add and remove users](doc:storyblok/admin/add-users) has the steps.

## Tokens for websites

A website reads content with a token that belongs to the space, not to a person. Create them under [[fact:storyblok#tokens_path]].[^2]

| Token | Reads |
|---|---|
| Public | Published content. The one for production |
| Preview | Drafts and published content |
| Asset | Private assets |
| Release | Content in one release |

These types come from Storyblok's token reference, which also lists a deprecated fifth, Theme.[^2] A preview token shows every reader your drafts, so keep it out of code that reaches the browser.

## Tokens for scripts and integrations

The Management API uses a personal access token, tied to one account and created under **My account → Account settings → Personal access tokens**.[^2] Choose the spaces and scopes with care. The default is all spaces you own, a token's settings cannot be changed later except its name, and it is shown only once.[^2]

Storyblok announced that it would revoke every older unscoped token on December 7, 2026, whatever its expiry date.[^3] If a deploy script or sync job stopped working around then, look at its token first. Current ones start with `sb_pat_`.[^3]

A personal token depends on its owner's account. For anything that must keep running, use a shared service account instead of an employee's.

## Sign-in rules

Every plan has two-factor authentication, but only Premium and Elite can force it.[^5] Signing in through GitHub skips Storyblok's own two-factor check,[^4] so ask people who use it to protect their GitHub account. A login lasts seven days unless the organization changes the session timeout.[^1]

The Storyblok MCP server, which lets AI tools work in your spaces, is allowed by default. Organization owners and admins can switch it off in the organization's security settings.[^1]
