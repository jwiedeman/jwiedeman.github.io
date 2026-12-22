---
title: Organizations and projects
summary: An organization holds members, billing and the region; each project has its own token and data. Use separate projects for production and development, and set IP capture and retention early.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/settings/organizations
    quotes:
      - "An organization is the highest abstraction level within a PostHog instance. It's made up of projects (see more in the project settings guide) and members."
      - "PostHog Cloud users can create, manage, and join organizations without limits."
      - "Multiple organizations and projects aren't available on open source hobby deployments."
      - "Note: EU organizations automatically default to IP data capture disabled for GDPR compliance. Existing projects are not affected by this setting"
      - "A window can't be longer than your plan's."
      - "Organization admins and owners can view all personal API keys that have access to their organization or its projects."
      - "Note: This feature requires a plan that includes organization security settings."
      - "An organization can be deleted by any organization Owner. This action is irreversible."
  - url: https://posthog.com/docs/settings/projects
    quotes:
      - "All data belongs to a single project and all queries are project-specific."
      - "For most companies, we recommend creating three projects"
      - "Usage from every project in your organization counts toward one bill and one free allowance"
      - "We also strongly recommend keeping your apps and marketing website on the same production project."
      - "Each project can belong to only one group."
      - "You can always regenerate this token, but keep in mind that the old one will be immediately revoked."
      - "You need to be an owner or admin of both the originating organization and the target organization to move a project"
      - "all original organization members will lose access (including via things like API keys) unless they also are part of the target organization"
      - "Cross-region migration is only available to customers on the Scale or Enterprise plan"
      - "This option is free and available to all customers regardless of plan level."
  - url: https://posthog.com/pricing.md
    quotes:
      - "Generous monthly usage limits on every product. 1 project."
      - "6 projects. 2-year data retention."
  - url: https://posthog.com/platform-packages
    quotes:
      - "Unlimited projects, white labeling, HIPAA BAA, SSO enforcement"
  - url: https://posthog.com/docs/privacy/data-storage
    quotes:
      - "All data under the project (including events) are automatically removed"
      - "Deletion is processed in the background and typically takes a couple of minutes."
  - url: https://posthog.com/docs/product-analytics/privacy
    quotes:
      - "This option is only available to customers on the boost, scale or enterprise as it requires significant engineering time."
  - url: https://posthog.com/tutorials/cookieless-tracking
    quotes:
      - "go to Settings > Project > Web analytics, turn on Enable cookieless tracking, and click Save"
  - url: https://posthog.com/docs/api/personal-api-keys
    quotes:
      - "Personal API keys can enable full access to your account, like logging in with your email and password. You can create multiple, give them different scopes"
      - "A personal API key works only in the region where you created it."
      - "because the accounts are separate"
order: 2
---

An organization is the top level. It holds projects and members.[^1] Billing is per organization: every project shares one bill and one free allowance.[^2] A project is a sealed set of data with its own token, and queries never cross from one project to another.[^2]

US Cloud and EU Cloud are separate. An account, and any API key made in it, works only in its own region.[^8]

## How many projects

PostHog recommends three: local development, staging and production. Keep your marketing site and your app in the *same* production project, or you cannot follow a person from the first blog visit to the paid account.[^2] Filter by host when you need them apart.

| Plan | Projects |
|---|---|
| Free | 1[^3] |
| Pay-as-you-go | 6[^3] |
| Boost, Scale, Enterprise | Unlimited[^4] |
| Self-hosted hobby deployment | One project in one organization[^1] |

On the Free plan you have no second project for tests, so stop test data at the source: do not run `posthog.init()` on `localhost`.

With many projects, give each a **Project group** under Settings → Project → Customization → Project details. Groups only tidy the project switcher.[^2]

## Settings to decide early

- **Region.** Choose it before you send data. See [moving regions](#move-or-delete).
- **IP capture.** The organization sets a default for *new* projects. It is off for EU organizations. Changing it leaves existing projects alone.[^1]
- **Events retention.** Set for the organization or per project, never longer than the plan allows.[^1] See [data retention](doc:posthog/admin/data-retention).
- **Cookieless tracking.** Off until you turn it on in Settings → Project → Web analytics.[^7] See [consent](doc:posthog/setup/consent#option-2-count-without-cookies).

## Tokens and keys

The **project token** is public and only sends data. Regenerating it revokes the old one at once, so every page that still carries the old token stops reporting.[^2] **Personal API keys** belong to one user and can read and change data, within the scopes you give them.[^8] Admins and Owners can list all keys that reach the organization, on plans with organization security settings.[^1]

## Move or delete

You can move a project to another organization in the same region yourself, free, on any plan. Look under **Danger zone** in project settings. You must be an Admin or Owner of both organizations, and people who are not in the target organization lose access, along with their API keys.[^2]

Moving between regions is done by PostHog engineers. PostHog's own pages disagree on who qualifies: the projects page says Scale or Enterprise only,[^2] while the privacy page also lists Boost.[^6] Ask before you buy a package for it.

Deleting a project removes all its events.[^5] Only an Owner can delete an organization, and it cannot be undone.[^1]
