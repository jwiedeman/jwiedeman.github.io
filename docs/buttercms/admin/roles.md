---
title: Roles and permissions
summary: Admin, publisher and author are the built-in roles. Only admins see API tokens, webhooks and preview settings, so developers need admin.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/create-content/collaborating-with-teams/default-roles
    quotes:
      - "three default roles for users: admin, publisher, and author"
      - "Can edit, publish, and delete content, but cannot manage users or configure content schemas."
      - "Can create and edit draft content (Blog Posts, Pages, Collections) but cannot publish content live to your site."
      - "Access API tokens or account settings"
      - "Configure webhooks or integrations"
      - "Only admins can delete pages and collection items if localization is enabled."
      - "Default roles apply to all content types equally"
  - url: https://buttercms.com/docs/build-your-app/performance/usage-limits.md
    quotes:
      - "| **Roles** | 2 | 2 | 3 | 3 | Unlimited |"
  - url: https://buttercms.com/docs/create-content/collaborating-with-teams/custom-roles-permissions
    quotes:
      - "Custom roles are available when enabled for your account."
      - "any permission not explicitly granted will be denied"
      - "Admin settings (locales, users, webhooks) require the"
      - "ButterCMS permissions work at the content type level, not the individual field level."
      - "or access to specific media library folders"
      - "takes precedence over granted access"
      - "and click Add Role"
      - "Admin users will be able to manage schemas, organization settings, and users."
  - url: https://buttercms.com/docs/create-content/publishing-lifecycle/scheduling-publication
    quotes:
      - "and saved as a Draft, the previously Scheduled Published Date is"
  - url: https://buttercms.com/pricing/
    quotes:
      - "Custom roles"
order: 3
---

ButterCMS has three built-in roles:[^1]

| | Admin | Publisher | Author |
|---|---|---|---|
| Create and edit drafts, upload media | Yes | Yes | Yes |
| Publish, unpublish, schedule | Yes | Yes | No |
| Delete content | Yes | Yes, but see below | No |
| Change page types, collections and components | Yes | No | No |
| Webhooks and preview URLs | Yes | No | No |
| API tokens, users, billing | Yes | No | No |

If localization is on, only admins can delete pages and collection items.[^1]

The plans allow two roles on Free and Basic, and three on Advanced and Professional.[^2] The documentation does not say which two, so ask before you plan an approval process on a small plan.

## Which role to give

A developer needs admin, because no other built-in role can see the API token, set up a webhook or change a field.[^1] There is no developer role without user management and billing.

For someone who only looks after analytics tags, no Butter role may be needed. The [tags are in your application](doc:buttercms/setup/add-scripts), not in Butter.

Authors can undo a schedule by accident. When an author edits a scheduled page and saves it as a draft, its publish date is removed.[^4] Tell authors to say so when they touch scheduled work.

## Custom roles

The built-in roles apply to all content alike.[^1] To let someone edit landing pages but not the blog, you need a custom role. The pricing page lists these under Enterprise,[^5] and support has to enable them.[^3] Then:[^3]

1. Go to **Manage Roles** and click **Add Role**.
2. Name the role. Turn on **Admin** only if it should manage users, content schemas, locales and webhooks.
3. Click **Add permission** and choose an action, such as **View** or **Create/Clone**.
4. Choose blog posts, page types or collections, or one particular page type or collection.
5. Repeat for each permission.

Anything you do not grant is denied, and an explicit "no access" beats a grant.[^3] Permissions stop at the content type. You cannot hide one field or one media folder.[^3] If a field must be kept from some editors, move it to a collection of its own.
