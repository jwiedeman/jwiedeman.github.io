---
title: Add and remove users
summary: Invite someone to a project or an organization, change their role, and close what stays open after you remove them.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/docs/admin-guides/project/team-members
    quotes:
      - "To access this screen, navigate to Project Settings > Team > Members."
      - "If your project is in an organization, the organization's Owners and Admins add people to the project and remove them."
      - "Click Invite members at the top right of the Project Members screen."
      - "Click Add to list to add the user to the invite queue."
      - "The person gets an email and accepts the invitation from My Projects."
      - "wait at least 15 minutes before resending an invitation"
      - "a maximum of three times within a 24-hour period"
      - "Open the context menu for that user and select Change role."
      - "Open the context menu for that user and select Remove from project."
      - "The user will lose access to the project immediately."
  - url: https://hygraph.com/docs/admin-guides/project/project-roles
    quotes:
      - "All Developer rights, and the ability to manage team members"
  - url: https://hygraph.com/docs/admin-guides/project/update-billing
    quotes:
      - "In an organization, the Seats limit below doesn't apply."
  - url: https://hygraph.com/pricing
    quotes:
      - "Seats 3 10 200"
  - url: https://hygraph.com/docs/admin-guides/organization/organization-members
    quotes:
      - "go to Settings > Members and click Invite members"
      - "An invitation expires 14 days after it's first sent."
      - "Resending doesn't restart the 14 days."
      - "Pending invitations count toward seats in use."
      - "You can also skip this and give access later."
      - "Removing someone takes away their access to every project in the organization."
      - "Admins can remove Members only."
      - "open the member's actions menu and select Remove from organization"
      - "To take away access to a project, click × next to it, then click Save."
      - "You can invite up to 20 people at once."
      - "Until it finishes, the member shows as Removing… and keeps their seat."
  - url: https://hygraph.com/docs/api-reference/basics/troubleshooting
    quotes:
      - "No invite found with this code, ensure you are logged in with the right account"
  - url: https://hygraph.com/docs/developer-guides/api-access/permanent-auth-tokens
    quotes:
      - "A token belongs to the project, not to the person who created it."
      - "the token keeps working until you delete it"
  - url: https://hygraph.com/docs/developer-guides/webhooks/trigger-builds-with-webhooks
    quotes:
      - "Build hook URLs don't require any authentication, so anyone with the URL can trigger a build of your site."
order: 2
---

Open [[fact:hygraph#members_path]].[^1] You need the Admin or Owner [role](doc:hygraph/admin/roles).[^2] If the project belongs to an organization, people are added and removed [there instead](#in-an-organization).[^1]

## Invite someone to a project

1. Click **Invite members**.
2. Enter the email address and choose a role.
3. Click **Add to list**. Repeat for more people.
4. Click **Invite**.

Step 3 only puts the person in a queue. Nothing is sent until you click **Invite**. They get an email and accept the invitation under **My Projects**.[^1]

Hobby has 3 seats and Growth has 10.[^4]

If they see "No invite found with this code", they are signed in with a different account from the one you invited.[^6] If the email never arrived, you can send it again after 15 minutes, up to three times in 24 hours, when the person has no Hygraph account yet.[^1]

## Change a role

Open the menu beside the person, choose **Change role**, pick the roles and click **Update**. One person can have several roles, so remove the old one with **×** when you add its replacement.[^1]

## In an organization

Go to the organization's **Settings → Members** and click **Invite members**. Choose an organization role, then add projects with a role for each. Everyone in the same invitation gets the same access, so invite different jobs separately.[^5]

- Project access is optional on the form. If you skip it, a Member joins but can open nothing.
- An invitation takes a seat as soon as it is sent. It expires after 14 days, and sending it again does not extend that.

Both rules are in Hygraph's organization guide.[^5] The seat limit is the organization's own, not that of each project's plan.[^3]

## Remove someone

**From one project:** open the menu beside the person and choose **Remove from project**. They lose access at once.[^1]

**From an organization:** in **Settings → Members**, choose **Remove from organization**. This closes every project in that organization, one at a time. Until it finishes, the person is listed as "Removing…" and keeps their seat. Admins can remove only Members, so ask an Owner to remove an Admin. To close one project only, open the member, click **×** beside the project and save.[^5]

Then close what removal does not touch:

1. **API tokens.** They belong to the project and keep working.[^7] If the person could see them, create a new token, put it in your site, then delete the old one.
2. **Projects outside the organization.** Each has its own member list.
3. **Build hook addresses.** Anyone who has one can start a build of your site.[^8] Replace it at your hosting company.
