---
title: How access works
summary: Manage account access and contributor permissions in Jimdo. Covers the single-owner model, Jimdo Creator vs.
status: imported
order: 1
---

Jimdo offers two distinct website builders -- Jimdo Dolphin (the AI-powered builder) and Jimdo Creator (the classic editor). Both use a single-owner account model with limited multi-user capabilities. Jimdo is designed for individuals and small businesses, so its user management features are minimal compared to enterprise platforms.

## Permission model overview

Jimdo uses a **single-owner model** with optional contributor access:

- **Account Owner** -- One person owns the Jimdo account and has full control over all sites, billing, and settings
- **Contributors** (Jimdo Creator only) -- Additional people can be granted limited editing access to specific sites
- **No roles exist in Jimdo Dolphin** -- The AI builder has no multi-user or contributor feature at all

There are no custom roles, permission toggles, or team workspaces.

## Jimdo Dolphin (AI Builder)

Jimdo Dolphin is the newer, simplified builder. User management is extremely limited:

- One account owner with full control
- No way to invite collaborators or share editing access
- The only way to share access is to share the account email/password directly
- No API access, no integrations portal, no developer tools

For team access on Dolphin sites, credential sharing through a password manager is the only option.

## Jimdo Creator (Classic)

Jimdo Creator has a basic contributor system:

**Account Owner capabilities:**
- Full access to all site editing, design, and layout tools
- Manage domains, SEO settings, and shop configuration
- Access billing and subscription management
- Invite and manage contributors
- Install and configure analytics

**Contributor capabilities:**
- Edit page content (text, images, basic widgets)
- Add and manage blog posts
- Manage store products and orders (if granted shop access)
- Cannot modify site design, layout, or navigation structure
- Cannot access billing, domain settings, or account settings
- Cannot add or remove other contributors

**Adding a contributor (Creator only):**
1. Log in to your Jimdo Creator site admin
2. Go to **Settings > Contributors** (or **Settings > User Management**)
3. Enter the contributor's email address
4. Select whether they get shop access in addition to content editing
5. Send invitation -- the contributor receives an email to set up their access

**Removing a contributor:**
1. Go to **Settings > Contributors**
2. Click the remove/delete icon next to the contributor
3. Confirm -- their access is revoked immediately

## Analytics and tracking

**Jimdo Dolphin:**
- Built-in statistics are available under the site dashboard (page views, visitor count). Only the account owner can view these.
- Google Analytics can be connected on paid plans (Business or higher) under **Settings > Tracking > Google Analytics**. Enter the GA Measurement ID.
- Custom script injection is not supported on Jimdo Dolphin -- you cannot add GTM, Facebook Pixel, or other custom tracking tags.

**Jimdo Creator:**
- Built-in statistics show page views and visitor data. Accessible to the account owner under **Statistics** in the admin menu.
- Google Analytics is configured under **Settings > Edit Head** on Business and higher plans. Paste the full GA or GTM snippet into the head section.
- Custom tracking code can be added via **Settings > Edit Head** (for header scripts) or by using the HTML widget within pages. This requires the account owner -- contributors cannot access head injection or HTML widgets.
- Facebook Pixel, conversion tracking, and other scripts can be added through the head editor.

Contributors cannot view analytics or install tracking code. All analytics management requires the account owner.

## API access

Neither Jimdo Dolphin nor Jimdo Creator provides a public API for site management:

- No REST API, GraphQL API, or content API is available
- No API keys or tokens can be generated
- No OAuth or webhook integration is supported
- For external integrations, Jimdo supports connecting specific services (Google Analytics, Google Search Console, Facebook) through the settings UI, but there is no programmatic access

## Plan differences affecting user management

| Feature | Free | Start | Grow | Business (Creator) |
|---------|------|-------|------|-------------------|
| Contributors | No | No | No | Yes (Creator only) |
| Custom head code | No | No | No | Yes |
| Google Analytics | No | No | Yes | Yes |
| Custom domain | No | Yes | Yes | Yes |

Jimdo Dolphin plans (Play, Start, Grow, Unlimited) do not include contributor features regardless of tier.

## Security considerations

- Jimdo does not support two-factor authentication for account login
- There is no SSO, LDAP, or SCIM integration
- Password reset is handled via email
- Session management is controlled by Jimdo -- no configurable timeouts
- No admin activity log or audit trail is available
- If sharing credentials (the only option for Dolphin), change the password when revoking someone's access
- Jimdo Creator contributor access is revoked instantly when removed, but shared account credentials (for Dolphin) require a password change

## When Jimdo is not enough

If your team needs multiple editors with different permission levels, role-based access control, or API integrations, Jimdo is likely not the right platform. Consider WordPress, Webflow, or a headless CMS that supports team collaboration natively.

## Sub-pages in this section

- [Roles and Permissions](doc:jimdo/admin/roles) -- Owner vs. contributor capability comparison and plan-level feature access
- [Adding and Removing Users](doc:jimdo/admin/add-users) -- Contributor invitation workflow, credential sharing practices, and access revocation
