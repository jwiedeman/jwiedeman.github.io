---
title: Add a user
summary: Owners and Admins click "Add a team member" on the team page; the invitee sees every website until you restrict them, and each user beyond the plan costs $20 a month.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/explained/team-roles
    quotes:
      - "Owners and admins can add team members on the team page. Click “Add a team member”, fill in the email address and role of each person, and send the invites."
      - "Each person gets an email and joins the team after accepting the invite."
      - "Everyone you invite gets access to all current and future websites. To limit this, edit the member after sending the invite and choose “Selected websites”."
      - "Before you send the invites, you see what the extra users cost"
      - "we charge the prorated amount for the rest of the current billing period right away"
      - "nothing is charged until the trial ends"
      - "we add the extra users to your invoice from the next billing period"
      - "On the Free plan, you need to upgrade your plan before you can add team members."
      - "Some older plans can’t add users beyond the users they include."
      - "modify website settings such as visibility (public/private)"
  - url: https://www.simpleanalytics.com/pricing.md
    quotes:
      - "Users: 1 included, then $20 per extra user per month ($200 per year)"
  - url: https://docs.simpleanalytics.com/api/stats
    quotes:
      - "If your website is public, you can get the JSON data without credentials."
      - "When a public website hides its top pages, page data still needs an API key"
  - url: https://docs.simpleanalytics.com/email-reports
    quotes:
      - "You can add people who don’t use Simple Analytics too."
      - "Your plan sets how many email reports you can add."
  - url: https://docs.simpleanalytics.com/okta-saml-sso
    quotes:
      - "contact us and ask us to enable SSO setup for your team"
      - "Invite them from your Simple Analytics team settings."
      - "Once we confirm the setup, test logging in"
  - url: https://docs.simpleanalytics.com/microsoft-entra-saml-sso
    quotes:
      - "Use this guide to connect Microsoft Entra to your Simple Analytics team with SAML SSO."
order: 3
---

You must be an Owner or Admin.[^1]

1. Open the team page and click **Add a team member**.
2. Enter each person's email address and choose a [role](doc:simple-analytics/admin/roles).
3. Check the cost shown, then send the invites. Each person joins on accepting the email.
4. To limit what someone sees, edit the member after sending the invite and choose **Selected websites**. Until you do, they have access to every current and future website.

Step 4 can only be done afterwards, so do it straight away for freelancers and clients.

## Cost

The Simple plan includes one user, and each extra one is $20 a month.[^2] If you pay by card, the rest of the current period is charged at once, or at the end of the trial if you are still in one. If you pay by invoice, the user is added from the next period. The free plan cannot add members, and some older plans cannot go past the users they include.[^1]

## Share without paying for a user

- **Email report.** You can send a weekly or monthly report to people who have no account. The plan limits how many reports you can add.[^4]
- **Public website.** An Admin or Developer can make a website public.[^1] Anyone can then read its statistics, also through the Stats API without a key[^3] (page data can be hidden), so use this only for numbers you would publish.

## Single sign-on

SAML works with Okta[^5] and Microsoft Entra.[^6] If the SSO settings are missing, support has to turn them on for your team, and support also has to confirm your setup before you can test a login. SSO does not replace the invite: after assigning people in Okta you still invite them from the team settings.[^5]
