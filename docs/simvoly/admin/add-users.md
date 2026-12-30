---
title: Add and remove users
summary: Invite people under Dashboard → Admins, choose the project, website or funnel, and remove them in the same place.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.easyfunnels.io/en-us/article/inviting-a-contributorteam-member-to-a-website-as-an-admin-zniawh/
    quotes:
      - 'You can do that by going to Dashboard -> Admins.'
      - 'By clicking on Add An Admin you can invite a new person to the website.'
      - 'you can select the various levels of access you want the person to have'
      - 'They will receive an invite only to the website you invite them to.'
      - 'they will receive an email with an invitation link to register and get access to the website'
      - 'As a website owner you can always remove someone from the contributor''s list.'
  - url: https://docs.blankblocks.com/blankblocks-platform/website-builder/dashboard-overview.md
    quotes:
      - 'Set your **admin permissions** and simply type in the email address of your admin'
      - 'This enables you to give permissions on other projects or funnels'
  - url: https://simvoly.com/pricing
    quotes:
      - "Admins 2 2 2 2"
      - "Memberships — ✓ ✓ ✓"
  - url: https://help.funnelrun.com/add-edit-members/
    quotes:
      - 'In the Engage section, you will see all the current users on your website. You can filter them by groups or add a new one manually from the Add Member button.'
      - 'You can also reset the password or delete the user.'
  - url: https://simvoly.com/blog/membership-and-page-access-restrictions-in-simvoly
    quotes:
      - "If you add a member manually, he will receive an email invitation to set his password."
  - url: https://help.funnelrun.com/members-settings/
    quotes:
      - 'when someone registers, it requires a manual approval by a website admin to grant access'
  - url: https://docs.google.com/document/d/1gRtNFySABEDMNlDA-5KRDY6UPRRcvLKhqwnzfo_q1yo/mobilebasic
    quotes:
      - "ADMIN - extra admins addon. Values: any positive integer value"
      - "To add an admin to a project or a single site or funnel in a project"
  - url: https://help.funnelrun.com/page-restrictions/
    quotes:
      - 'only members of a specific group would have access to that page'
  - url: https://buildersupport.gitbook.io/help-docs/platform/crm/membership-secured-content.md
    quotes:
      - 'Choose this option from the **Page Access dropdown**'
      - 'Assign the groups that should have **access**'
  - url: https://buildersupport.gitbook.io/help-docs/platform/crm/create-a-membership-group.md
    quotes:
      - '**Go to the Contacts Tab ("CRM")**'
order: 2
---

Every plan from Starter to Elite lists two admins.[^3] Simvoly also has an add-on for extra ones.[^7] The menu names below come from [resellers' help centers](doc:simvoly#where-these-pages-get-their-facts), because Simvoly's own does not cover this.

## Add someone

1. In the **Dashboard**, open **Admins**.
2. Click **Add An Admin** and enter the email address.
3. Choose the scope: the entire project, one website or one funnel.[^7]
4. Choose the [permissions](doc:simvoly/admin/roles).[^2]
5. Send the invitation. Someone who has no account yet gets an email with a link to register.[^1]

An invitation covers only what you selected.[^1] Someone who works on two projects needs access to each.

## Remove someone

Open **Admins** again and remove the person. The owner of the website can always do this.[^1]

Removing an admin does not undo what they set up. Also check:

- **Custom code** in the settings of the website and [each funnel](doc:simvoly/setup/add-scripts#funnels), for scripts nobody can explain.
- **Applications** in the website settings, where the [API key](doc:simvoly/setup/add-scripts#do-not-share-the-api-key) and other connections are.
- Accounts outside Simvoly, such as the domain registrar, Stripe and Google Analytics.

## Members of your website

Members sign in to your site as visitors and cannot edit it. The plan table lists memberships from Business up, not for Starter.[^3] Add one with **Add Member** in the contacts area, which is called **Contacts** in some versions[^10] and **Engage** in others. You can delete a member or reset the password there too.[^4] A member you add gets an email to set a password.[^5]

If people can register by themselves, turn on **Member Approval**, or anyone who signs up gets in.[^6] Which pages a member can open depends on the member groups selected under **Members Only** in the page's settings.[^8][^9]
