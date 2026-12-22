---
title: How access works
summary: People get roles in an organization and in each project, separately. Software gets robot tokens. Published content in a public dataset needs neither.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sanity.io/docs/platform-management/platform-terminology
    quotes:
      - "Organization and project roles are two different sets of roles to control user access at different levels of granularity"
      - "Organization members are not automatically granted access to projects owned by the organization."
      - "Organization administrators don't automatically have access to every project in the organization. However, they do have the ability to fully manage user membership in projects (including their own membership)."
      - "A member of one project is not automatically granted access to any other"
  - url: https://www.sanity.io/docs/content-lake/ids
    quotes:
      - "Any document ID containing a dot is considered private and has restricted accessibility"
      - "is accessible without authentication, while all subpaths are private"
  - url: https://www.sanity.io/docs/user-guides/roles
    quotes:
      - "or through the project settings available at"
      - "If your dataset is public all project members will have read access to your published content even if their role is set to no access"
  - url: https://www.sanity.io/docs/content-lake/keeping-your-data-safe
    quotes:
      - "Assets stored in a dataset are public on the asset CDN, even when the dataset is private."
      - "Per-asset visibility and signed URLs are available only for Media Library assets."
      - "Never add an access token to JavaScript that is bundled for client-side use and served publicly unless you take extra precautions"
      - "Delete the leaked token first, even if that interrupts service, and create its replacement afterward."
  - url: https://www.sanity.io/docs/content-lake/datasets
    quotes:
      - "every private dataset is switched to public"
      - "Datasets that were made public during the downgrade stay public until you set them back to private yourself."
      - "either by downgrading manually or by letting a Growth trial expire"
      - "Every dataset you want private has to be set back by hand."
      - "sanity datasets visibility set <dataset-name> private"
  - url: https://www.sanity.io/docs/content-lake/http-auth
    quotes:
      - "Your API token is personal, and gives complete access to the Sanity API as your user."
      - "you must have developer, admin, or an equivalent custom role in the project"
      - "then go to API > Tokens and use the Add new token"
      - "it will be displayed exactly once"
      - "Robot tokens last until deleted by default. As of June 2026, you can set an expiration date when you create a token"
      - "Using a separate token for each application makes it easier to replace it or revoke access, if necessary."
      - "shows Last used for each robot token, for both project and organization tokens"
      - "Last used covers use since October 10, 2026."
  - url: https://www.sanity.io/docs/cli-reference/tokens
    quotes:
      - "viewer-published reads only published documents, for production sites and apps. viewer also reads drafts and release versions, for previews and Visual Editing."
  - url: https://www.sanity.io/docs/platform-management/activity-feed
    quotes:
      - "Membership, invitations, roles, and permissions."
      - "Activity Feed does not provide a complete history of content changes."
      - "API tokens, CORS origins, webhooks, and GraphQL configuration."
  - url: https://www.sanity.io/pricing
    quotes:
      - "Activity feed: Event records Not included— 90 days 365 days"
      - "2 datasets (public only)"
  - url: https://www.sanity.io/docs/platform-management/plans-and-payments
    quotes:
      - "You must be an administrator in the project and the source organization, but can be a billing manager, administrator, or developer in the receiving organization."
      - "The receiver will be responsible for paying any overage charges accrued on the project."
      - "Team members with non-admin roles are converted to viewers."
order: 1
---

There are two sets of [roles](doc:sanity/admin/roles). Organization roles cover billing and shared settings, and project roles cover content and project settings. Being in the organization does not open its projects, and joining one project does not open another. Even an organization administrator has no automatic access to a project, although they can add themselves.[^1]

Both kinds are managed at `sanity.io/manage`, which Sanity calls Manage.[^3]

## What anyone can read

In a public dataset, every published document can be read without signing in. Drafts cannot, because their IDs contain a dot and Sanity treats such IDs as private.[^2] A custom role set to "No access" does not change this: members can still read published content in a public dataset.[^3]

So do not store private notes, unreleased prices or keys in ordinary fields of a public dataset, even if your site never shows them. The Free plan has public datasets only.[^9]

A private dataset hides documents, not files. An image or PDF stays public to anyone who has its URL. Restricting single files needs the separate Media Library product.[^4]

## The downgrade trap

When a project moves to the Free plan, every private dataset becomes public. This also happens when a Growth trial runs out. Upgrading again does not reverse it.[^5] Members with a role other than Administrator become Viewers at the same time.[^10]

After any plan change, check each dataset. Only paid plans allow private ones, so upgrade first and then set each dataset back by hand:[^5]

```sh
sanity datasets visibility set <dataset-name> private
```

## Tokens for software

Do not use a person's own token in an application, because it can do whatever that person can do. Create a robot token instead, one for each application.[^6]

1. Go to [[fact:sanity#tokens_path]]. You need the Developer or Administrator role, or a custom role that allows it.
2. Click **Add new token**, choose the permissions and set an expiry date if you can keep up with renewals.
3. Copy it at once. It is shown only once.[^6]

For a website that reads a private dataset, choose the `viewer-published` role. The plain `viewer` role also reads drafts, which only a preview needs.[^7]

Robot tokens last until someone deletes them unless you set an expiry. The **Last used** column on the same page helps you find dead ones, but it only knows about use since October 10, 2026.[^6]

Never ship a token in browser code without extra precautions. If one leaks, delete it first and repair the application afterward.[^4]

## See who changed what

The Activity Feed records invitations, role changes, tokens, webhooks and CORS origins. It is not a full record of content edits.[^8] Growth keeps 90 days of it and Enterprise 365. Free does not include it.[^9]

## Hand a project to a client

A project can move to another organization. You must be an administrator of both the project and the organization it leaves, and hold a billing manager, administrator or developer role in the one that receives it. The receiver takes on any overage already run up that month, so check the usage first.[^10]
