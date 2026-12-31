---
title: Add a user
summary: An Admin opens Settings → Team, selects Add team member, enters the email and role, and the person gets access after accepting the emailed invitation.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
    quotes:
      - "Select a project. Go to Settings -> Team -> Add team member."
      - "Enter an email ID and select the member role. Select Add."
      - "The new team member can view the project in My Projects once they accept the invitation received through email."
      - "There's no limit on the number of users you can add to a project. However, only 10 pending invites are allowed at a time."
      - "Choose the member from the list of team members and select Cancel invite."
      - "Choose the member from the list of team members and select the user role from the menu."
      - "You can change the user role to Admin only if you are an Admin of the project."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
    quotes:
      - "confirm that the organization's IT team allows email messages from @microsoft.com"
      - "Instruct the team member to check spam or bulk email folders."
      - "Even with the right email, using a different authenticator doesn't allow you to sign in successfully."
order: 2
---

To add someone to a Microsoft Clarity project, an Admin sends an email invitation from the project's settings. Members are per project, so repeat it for each one.[^1]

1. Open the project and go to [[fact:microsoft-clarity#team_path]].
2. Select **Add team member**.
3. Enter the email address and choose **Admin** or **Team member** ([roles](doc:microsoft-clarity/admin/roles)).
4. Select **Add**.

The project appears in the person's **My Projects** after they accept the email. There is no limit on members, but only 10 invitations can be pending at once. To withdraw one, select the person and **Cancel invite**.[^1]

If the invitation does not arrive, check the address, the spam folder, and that the company's mail system accepts mail from `@microsoft.com`. The person must later sign in with the same sign-in provider they signed up with. The right email address through a different provider does not work.[^2]

## Change a role

In [[fact:microsoft-clarity#team_path]], select the person and pick the new role from the menu. Only Admins can do this.[^1]
