---
title: Add a user
summary: In Settings → Organization → Members, invite the person by email. The invite lasts 3 days, works only for that address, and a new person joins as a Member.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/settings/organizations
    quotes:
      - "By default, any organization member can create and view organization invites."
      - "Admins and owners can restrict this by disabling Members can invite in organization settings"
      - "Invites are valid for 3 days after creation and only for the specified email."
      - "Emails can be resent by removing and re-adding the invitee."
      - "If the PostHog instance can't send emails, remember to share the invite link yourself."
      - "Newly-joined users get the basic Member access level."
      - "pending invites for your email appear in the project switcher"
      - "all existing members of the organization get notified about this with an email"
      - "People who belong to another organization can't join this one until they leave the other organization."
      - "You can skip this and create your own organization instead."
      - "Find this under Settings > Organization > Members"
  - url: https://posthog.com/docs/settings/access-control
    quotes:
      - "Inviting new members (only for current level or below) *"
      - "Access levels can be viewed and changed in the Members section of organization settings."
      - "Managing members (changing roles, removing, etc.)"
      - "No access – Members need explicit permission to access the project"
      - "All projects are open to all members and all resources are open to all members with"
  - url: https://github.com/PostHog/posthog/blob/master/frontend/src/scenes/settings/organization/Invites.tsx
    quotes:
      - "Invite team member"
      - "Our email provider is blocking email to this address, usually because an earlier email bounced."
  - url: https://posthog.com/docs/api
    quotes:
      - "you can send 50 invites per hour and 200 per day"
      - "This also applies to invites sent from the PostHog UI."
  - url: https://posthog.com/docs/settings/authentication/sso
    quotes:
      - "use the Enable automatic provisioning toggle"
      - "Just-in-time user provisioning creates a new account whenever a first-time user logs in using any available SSO provider and an email address that matches your verified domain."
      - "You will have to add a TXT record to your DNS zone with a specific value to prove you have authority over the domain."
      - "the record must be kept at all times, as we do periodic DNS verification"
      - "This applies to existing users too and users not in your organization."
  - url: https://posthog.com/docs/settings/authentication/scim
    quotes:
      - "Assigning a user to the PostHog application in your IdP creates the user in PostHog with the mapped role."
      - "your organization must be subscribed to a platform package that offers SCIM"
  - url: https://posthog.com/pricing.md
    quotes:
      - "There are no per-seat charges."
  - url: https://posthog.com/platform-packages
    quotes:
      - "Unlimited projects, white labeling, HIPAA BAA, SSO enforcement"
      - "Customize who can invite members to your organization."
      - "Verify your domains to enforce SSO and automatically add users with matching email addresses to your organization."
order: 4
---

To add someone to PostHog, an existing member invites them by email in the organization's settings.[^1] The steps:

1. Open [[fact:posthog#members_path]].[^1]
2. Click **Invite team member** and enter the email address.[^3] You can only invite at your own level or below.[^2]
3. Send it. PostHog Cloud emails the invite. A self-hosted instance without email gives you a link to pass on.[^1]

The invite lasts 3 days and works only for that address.[^1] New people join as a [Member](doc:posthog/admin/roles) and existing members get an email about it.[^1] There is no charge per seat.[^7]

By default any member can invite others. Admins and Owners can turn off **Members can invite**.[^1] PostHog lists that control among the features of its paid packages.[^8]

On Free and pay-as-you-go plans a new member sees every project and can edit everything in it.[^2] On a paid package, a project whose default is **No access** stays closed until you add a rule for the person.[^2]

## Change a level

An Admin or Owner changes it in the same Members section.[^2]

## Larger teams

- **Automatic provisioning.** Verify your email domain with a DNS `TXT` record and turn on **Enable automatic provisioning**. Anyone who then signs in through SSO with a matching address gets an account.[^5] It is a platform package feature.[^8] Leave the record in place, because PostHog checks it again.[^5]
- **SSO enforcement.** Applies to everyone with an address on that domain, including people outside your organization.[^5] It needs at least the Boost package.[^8]
- **SCIM.** Assigning someone to the PostHog app in your identity provider creates their account. It needs a platform package that includes SCIM.[^6]

## If it does not work

| Symptom | Cause and fix |
|---|---|
| The invite expired or never arrived | Remove the invite and add the person again[^1] |
| A warning on the invite about blocked email | An earlier email bounced. Send them the invite link directly[^3] |
| The person has an empty PostHog | They created their own organization at sign-up. The invite waits in their project switcher[^1] |
| Someone who already uses PostHog elsewhere cannot join | Your organization limits members to one organization. They must leave the other one first[^1] |
| Invites stop sending during a large rollout | The limit is 50 an hour and 200 a day for the whole organization[^4] |
