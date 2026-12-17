---
title: Roles
summary: Each Clarity project has two roles, Admin and Team member; Admins manage settings and people, and team members can view and work with all the data.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
order: 1
---

There is no account or organization level. Every project has its own list of people, and whoever creates a project becomes its Admin.

| Action | Admin | Team member |
|---|---|---|
| View recordings, heatmaps and the dashboard | Yes | Yes |
| Share heatmaps, save segments, add labels | Yes | Yes |
| Change settings, including masking, IP blocking, smart events and API tokens | Yes | No |
| Add and remove people, change roles | Yes | No |
| Delete the project | Yes | No |

Any number of people can be Admins. Make at least two, because a project with no Admin left cannot change its settings, and recovering it means proving you own the site.

## Getting back into a project

If nobody with access remains, Microsoft can add you as Admin once you prove ownership: add a `clarity-site-verification` meta tag with the value Microsoft's troubleshooting page gives to the site's `<head>`, then contact Clarity support with the project ID and the sign-in provider you use.

Clarity does not support single sign-on with your company's Microsoft Entra ID (Azure AD) tenant. People sign in with their own accounts.

How to [add someone](doc:microsoft-clarity/admin/add-users) and [remove someone](doc:microsoft-clarity/admin/remove-users).
