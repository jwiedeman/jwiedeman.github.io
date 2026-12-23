---
title: Roles
summary: Each Clarity project has two roles, Admin and Team member; Admins manage settings and people, and team members can view and work with all the data.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
    quotes:
      - "Once you sign up to Clarity and add a new project, you're now the project's Admin."
      - "Admin: An Admin has complete access to the project. There can be multiple Admins for a project."
      - "Team member: A member added by the Admin has read and write access to the project."
      - "You can only modify project settings if you're an Admin of the project."
      - "Manage settings Yes No"
      - "Delete project Yes No"
      - "Share Heatmaps Yes Yes"
      - "Save segments Yes Yes"
      - "View Heatmaps Yes Yes"
      - "View Recordings Yes Yes"
      - "Change roles Yes No"
      - "Remove team member Yes No"
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "Any team member with access to a project can create labels."
      - "There's no limit on the number of Admins for a project."
      - "Microsoft Clarity doesn't support authentication via your company's AAD instance."
      - "users from your company should be able to log into Clarity using their company email accounts, which might require your admin's approval"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/ip-exclusion
    quotes:
      - "If you aren't, you can see which IP addresses are blocked, but you can't change anything."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
    quotes:
      - 'Add <meta name="clarity-site-verification"'
      - "Contact us with project ID and authentication provider, once this change is deployed."
      - "If this matches, we can manually add you as the project admin."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
    quotes:
      - "Only project admins can change masking modes or add and remove masking elements."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/smart-events
    quotes:
      - "Only admins of a project can create smart events."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
    quotes:
      - "Only project admins can manage access tokens."
order: 1
---

Roles belong to a project. Whoever creates a project becomes its Admin, and everyone else on it is either an Admin or a Team member.[^1]

| Action | Admin | Team member |
|---|---|---|
| View recordings and heatmaps[^1] | Yes | Yes |
| Share heatmaps, save segments[^1] | Yes | Yes |
| Create labels[^2] | Yes | Yes |
| Change settings[^1] | Yes | No |
| See which IP addresses are blocked[^3] | Yes | Yes |
| Add and remove people, change roles[^1] | Yes | No |
| Delete the project[^1] | Yes | No |

"Change settings" includes masking,[^5] IP blocking,[^3] smart events[^6] and export tokens.[^7] A project can have any number of Admins.[^2] Make at least two, because recovering a project nobody can open means proving to Microsoft that you own the site.

## Getting back into a project

Microsoft can add you as Admin once you prove ownership. Add the `clarity-site-verification` meta tag given on its [troubleshooting page](https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings) to the site's `<head>`, publish it, then contact Clarity support with the project ID and the sign-in provider you use.[^4]

## Company sign-in

Clarity does not authenticate against your company's own Azure AD (Entra ID) tenant. People can sign in with company email accounts, though your directory administrator may have to approve that.[^2] Someone who signed up with a personal account keeps access when you close their company account, so [remove them from each project](doc:microsoft-clarity/admin/remove-users) as well.
