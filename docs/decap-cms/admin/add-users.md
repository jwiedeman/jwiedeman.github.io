---
title: Add and remove users
summary: Where to add and remove editors for each backend. Decap has no user screen of its own; it happens at GitHub, GitLab, Netlify or Decap Turbo.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/inviting-collaborators-to-a-personal-repository
    quotes:
      - "In the \"Access\" section of the sidebar, click Collaborators."
      - "Click Add people."
      - "Once they accept your invitation, they will have collaborator access to your repository."
  - url: https://docs.github.com/en/account-and-profile/how-tos/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/removing-a-collaborator-from-a-personal-repository
    quotes:
      - "To the right of the collaborator you want to remove, click Remove."
  - url: https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization
    quotes:
      - "Write: Recommended for contributors who actively push to your project"
      - "Triage: Recommended for contributors who need to proactively manage issues, discussions, and pull requests without write access"
  - url: https://docs.gitlab.com/user/project/members/
    quotes:
      - "In the left sidebar, select Manage > Members."
      - "Select Invite members."
      - "Next to the project member you want to remove, select Remove member."
      - "An inherited member from a parent group, you can only remove them from the parent group itself."
  - url: https://decapcms.org/docs/gitlab-backend/
    quotes:
      - "GitLab default branch is protected by default, thus typically requires maintainer permissions in order for users to have push access."
  - url: https://decapcms.org/docs/turbo-roles-and-members/
    quotes:
      - "From the organization's Members page, invite by email and optionally grant site access with a role for each site in the same step."
      - "Invitees don't need an existing account"
      - "Being an org member grants no site access on its own"
      - "Owners create and delete sites, invite and remove members, manage billing"
  - url: https://decapcms.org/docs/turbo-billing/
    quotes:
      - "Seats 1 1 5, plus €6 a seat 30, plus €6 a seat"
      - "Every organization member other than the owner is locked out."
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/identity/registration-login/
    quotes:
      - "By default, Identity user registration is Open, meaning any visitor can sign up using a form you add to your project."
      - "select Identity > Registration > Registration preferences"
      - "you can always invite new Identity users to your project by navigating to Identity > Users"
      - "Netlify users on your team with any role can invite new Identity users."
  - url: https://decapcms.org/docs/choosing-a-backend/
    quotes:
      - "That way all links in emails will point to the CMS page, which includes the identity widget."
      - "we're leaving the Roles field blank, which means any logged in user may access the CMS"
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/identity/identity-generated-emails/
    quotes:
      - "{{ .SiteURL }}/some/path/#invite_token={{ .Token }}"
      - "publishing them to a path on your deployed project, then specifying the path to the template file"
      - "This feature is available on Pro plans or higher."
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/identity/use-identity-in-functions/
    quotes:
      - "provides server-side user management: list, create, update, and delete users"
      - "can only run in Netlify Functions"
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/identity/manage-existing-users/
    quotes:
      - "Role changes take effect on the user's next login or token refresh."
  - url: https://unpkg.com/@netlify/identity/README.md
    quotes:
      - "admin.deleteUser(userId: string): Promise<void>"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-github/src/API.ts
    quotes:
      - "return result.permissions?.push ?? false;"
order: 2
---

Look at `backend` → `name` in `admin/config.yml`, then use the matching section. [How access works](doc:decap-cms/admin/access-overview) explains the difference.

## `github`

For a repository in a personal account:[^1]

1. Open the repository's **Settings** and click **Collaborators**.
2. Click **Add people** and choose the person.
3. Wait for them to accept the emailed invitation. Until then they cannot log in to Decap.

In an organization, give the person or their team the **Write** role on the repository. Read and Triage come without write access,[^3] and Decap turns those people away.[^14]

To remove someone, click **Remove** beside their name on the same screen.[^2] In an organization, also check the teams they belong to.

## `gitlab`

1. In the project, go to **Manage > Members** and click **Invite members**.[^4]
2. Choose a role. GitLab protects the default branch, so publishing usually takes **Maintainer**.[^5]

To remove someone, click **Remove member** beside their name. If they inherit access from a parent group, you have to remove them from that group.[^4]

## `turbo-github` or `turbo-gitlab`

An organization owner invites people by email from the **Members** page and can grant access to each site in the same step. The person does not need an account beforehand.[^6]

Do not skip the site. Being a member of the organization gives no access to any site.[^6] Every member takes a seat, the owner included. Free and Starter have only one, so a second editor needs Pro, which has five. Agency has 30. Extra seats on those two plans cost €6 a month each.[^7]

Owners remove members too.[^6]

## `git-gateway` on Netlify

Check registration first. Netlify Identity is open by default, which lets any visitor sign up.[^8] Unless you have set a role, every signed-in user can use the CMS.[^9] Go to **Identity > Registration > Registration preferences**, click **Configure** and choose **Invite only**.[^8]

1. In the Netlify project, go to **[[fact:decap-cms#identity_users_path]]** and send an invitation. Anyone on your Netlify team can do this.[^8]
2. The person opens the link in the email and sets a password.

The link leads to your home page, not to `/admin/`. If the Identity widget is only on the admin page, the invitation does nothing. Either add the widget to the home page or change the email template so that its links go to `/admin/`.[^9] The invitation link then becomes `{{ .SiteURL }}/admin/#invite_token={{ .Token }}`. You publish the template as a file on your site and enter its path under **Identity > Emails**. That needs Netlify's Pro plan or higher,[^10] so on a cheaper plan put the widget on the home page.

To remove someone, delete their Identity user. Netlify documents this as code: call `admin.deleteUser()` from the `@netlify/identity` package[^13] in a Netlify Function.[^11] If you limit access with [a role](doc:decap-cms/admin/roles#git-gateway-one-role-check-at-the-door), you can take that away in the dashboard instead. The old role still counts until the person's next login or token refresh.[^12]

## When someone leaves

Accounts are only part of it. If that person created the Git Gateway token, the login app at GitHub or GitLab, or the Turbo connection, the CMS can stop working for everybody when their account goes. Replace those first, from an account the team controls.
