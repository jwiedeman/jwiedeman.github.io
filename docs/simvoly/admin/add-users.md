---
title: Add and remove users
summary: Invite people under Dashboard → Admins, choose the project, website or funnel, and remove them in the same place.
status: proven
checked: 2026-12-22
sources:
  - url: https://intercom.help/swift-websites-ai/en/articles/11788330-admins-adding-a-team-member-or-contributor-to-a-project-site-funnel
    quotes:
      - "From your Dashboard, open the Admins section."
      - "Click Add an Admin to send an invitation."
      - "Choose the scope of access"
      - "Decide what permissions they should have"
      - "the person will receive an email link to sign up or log in"
      - "you can manage their access from the Admin Access panel"
      - "Remove access entirely if they no longer need it."
  - url: https://intercom.help/swift-websites-ai/en/articles/11802431-how-to-invite-a-team-member-staff-contributor-to-your-website-or-project
    quotes:
      - "They will receive an invite only to the specific website you are inviting them to."
      - "you always have the ability to change or remove someone's access from the same Admin tab"
  - url: https://simvoly.com/pricing
    quotes:
      - "Admins 2 2 2 2"
      - "Memberships — ✓ ✓ ✓"
  - url: https://intercom.help/swift-websites-ai/en/articles/11802200-add-edit-members
    quotes:
      - "You can filter them by groups or add a new one manually from the Add Member button."
      - "You can also reset their password, or delete the contact/member."
  - url: https://simvoly.com/blog/membership-and-page-access-restrictions-in-simvoly
    quotes:
      - "If you add a member manually, he will receive an email invitation to set his password."
  - url: https://intercom.help/swift-websites-ai/en/articles/11802352-members-settings
    quotes:
      - "when someone registers it requires a manual approval by website admin to grant access"
  - url: https://docs.google.com/document/d/1gRtNFySABEDMNlDA-5KRDY6UPRRcvLKhqwnzfo_q1yo/mobilebasic
    quotes:
      - "ADMIN - extra admins addon. Values: any positive integer value"
  - url: https://intercom.help/swift-websites-ai/en/articles/11788653-page-restrictions
    quotes:
      - "only members of a specific group (of your choosing) would have access to that page"
order: 2
---

Every plan from Starter to Elite lists two admins.[^3] Simvoly also has an add-on for extra ones.[^7] The menu names below come from [a reseller's help center](doc:simvoly#where-these-pages-get-their-facts), because Simvoly's own does not cover this.

## Add someone

1. In the **Dashboard**, open **Admins**.
2. Click **Add an Admin** and enter the email address.
3. Choose the scope: the entire project, one website or one funnel.
4. Choose the [permissions](doc:simvoly/admin/roles).
5. Send the invitation. The person gets an email with a link to sign up or log in.[^1]

An invitation covers only what you selected.[^2] Someone who works on two projects needs access to each.

## Remove someone

Open **Admins** again, select the person, and remove the access or reduce the permissions.[^1]

Removing an admin does not undo what they set up. Also check:

- **Custom code** in the settings of the website and [each funnel](doc:simvoly/setup/add-scripts#funnels), for scripts nobody can explain.
- **Applications** in the website settings, where the [API key](doc:simvoly/setup/add-scripts#do-not-share-the-api-key) and other connections are.
- Accounts outside Simvoly, such as the domain registrar, Stripe and Google Analytics.

## Members of your website

Members sign in to your site as visitors and cannot edit it. The plan table lists memberships from Business up, not for Starter.[^3] Add one with **Add Member** in the **Contacts** tab. You can delete a member or reset the password there too.[^4] A member you add gets an email to set a password.[^5]

If people can register by themselves, turn on **Member Approval**, or anyone who signs up gets in.[^6] Which pages a member can open depends on the member groups selected under **Members Only** in the page's settings.[^8]
