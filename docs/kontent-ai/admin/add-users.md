---
title: Add and remove users
summary: Invite people from Environment settings → Users. Nobody can be deleted, only deactivated, and the switch there covers one environment.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/learn/docs/users-roles/users
    quotes:
      - "In Environment settings > Users, click Invite users."
      - "Select a combination of roles and languages for each collection you assign to the user."
      - "The invitation expires if the new user doesn’t accept the invitation in 5 days."
      - "If you invite a new user by mistake, you can revoke the invitation."
      - "you assign the same combination of collections, roles, and languages to all invitees"
      - "you can invite them to another project within the same subscription, and they’ll count as one active user"
      - "Deactivating a user in the Environment settings applies to that project's environment only."
      - "In the Status column of a specific user, toggle the switch to deactivate the user."
      - "users cannot be removed from a project, only deactivated"
      - "you’ll be prevented from adding more users"
  - url: https://kontent.ai/learn/docs/users-roles/permissions
    quotes:
      - "The Invite and manage project members permission allows users to: Invite and deactivate users."
  - url: https://kontent.ai/learn/docs/subscriptions-payments/subscriptions
    quotes:
      - "To deactivate a user in all projects, go to your subscription’s Users tab and toggle the user's switch in the Status column."
      - "An active session expires within 31 days unless the user selects Sign out everywhere."
      - "Admins can’t end a user’s active session remotely."
      - "they won’t count towards the limit of users in your subscription plan"
      - "Disable the user in your identity provider to prevent future SSO sign-ins."
      - "Current usage includes users you have invited, those still pending, and active users."
      - "Click your initials in the bottom-left corner. Select Subscriptions."
  - url: https://kontent.ai/learn/docs/apis/api-keys
    quotes:
      - "Project managers can revoke other users’ personal API keys, but cannot see the API key value."
      - "Management API keys are managed by project managers. Project managers can specify additional users who can view the API key value."
      - "You suspect unauthorized API key usage, for example, after a user leaves your company."
      - "you might want to regenerate the shared Delivery API keys"
      - "the API key is revoked after a few minutes, and you get a new API key immediately"
      - "In Project settings > API keys"
  - url: https://kontent.ai/learn/docs/apis/management-api-v2/users
    quotes:
      - "The user becomes active in the environment you invite them to and deactivates in other environments."
      - "If you invite a user as a Project manager, the user gains access to all environments in a given project."
      - "you need a personal API key with the Invite and manage project members permission"
      - "https://manage.kontent.ai/v2/projects/{environment_id}/users"
      - "Manage access to all your projects by activating or deactivating a user."
  - url: https://kontent.ai/learn/docs/security/single-sign-on
    quotes:
      - "make sure it’s available in your subscription plan and contact our support team to help with the setup"
      - "you can still invite external contributors whose email addresses are different from those of your organization's"
  - url: https://kontent.ai/learn/docs/environments
    quotes:
      - "Users that exist ONLY in the original production environment will NOT appear in the new production environment after the swap."
      - "you can choose which users to activate by selecting their roles"
order: 2
---

## Invite someone

You need the **Invite and manage project members** permission.[^2]

1. Select the project and the environment.
2. Open **Environment settings → Users** and click **Invite users**.
3. Enter the email address.
4. Choose [roles](doc:kontent-ai/admin/roles) and languages for each collection.
5. Click **Invite**.

The invitation expires after 5 days, and you can send it again or revoke it.[^1] If you enter several addresses, everyone gets the same roles, collections and languages, so invite writers and developers separately.

Someone who works on several projects in one subscription counts as one active user.[^1] The count on the subscription's **Users** tab includes invitations that nobody has accepted yet.[^3] At the plan's limit you cannot invite more people.[^1]

## Deactivate someone

Users cannot be deleted. They stay in the project's history and are only deactivated.[^1] Where you do it decides how much it covers:

| Where | Effect |
|---|---|
| **Environment settings → Users**, the switch in the **Status** column | That environment only[^1] |
| Your initials → **Subscriptions** → the subscription → **Users**, the switch in the **Status** column | Every project in the subscription, and the seat is freed[^3] |

The first one is easy to mistake for the second. A person switched off in production may still be active in staging. When someone leaves the company, a subscription admin should use the second.

## The person may still be signed in

With single sign-on, disabling the account at your identity provider only stops new sign-ins. A session that is already open can last up to 31 days, and admins cannot end it remotely. Deactivate the user in Kontent.ai as well, which removes access to the projects, and ask the person to choose **Sign out everywhere** in their profile.[^3]

## Replace the keys

API keys are a separate way in. At **Project settings → API keys**:

- Revoke the person's personal key. Project managers can do this without seeing the key.
- Replace the shared keys that the person could read. Every Project manager can read the Delivery and Management keys, and so can anyone who was given access to a particular key. A Management key matters more, because it can change content. The old key stops working within minutes of regenerating it, so for a live site create a second key, switch the site over, and then revoke the old one.

Kontent.ai advises replacing keys after someone leaves the company.[^4]

## Environments

When you clone an environment, you choose which roles come along as active users. When you swap a new environment into production, the active and inactive users come from the old production environment, but people who exist only there are missing afterward.[^7] Check the user list after each swap.

## Do it by API

The Management API can invite people and change their roles, with a personal API key from someone who holds the same permission. The address contains the environment ID:[^5]

```bash
curl -X POST "https://manage.kontent.ai/v2/projects/$ENVIRONMENT_ID/users" \
  -H "Authorization: Bearer $PERSONAL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "collection_groups": [{
      "collections": [{ "codename": "marketing" }],
      "roles": [{ "id": "ROLE_ID", "languages": [{ "codename": "en-us" }] }]
    }]
  }'
```

We have not run this against a live project. The user becomes active in that environment and inactive in the others, except that a Project manager gets them all.[^5] Deactivating someone across projects is a job for the separate Subscription API.[^5]

## Single sign-on

SSO depends on your plan, and Kontent.ai's support sets it up with you. It covers your own organization's addresses. You can still invite outside contributors with other addresses,[^6] and disabling an account at your identity provider does nothing to them. Keep a list and deactivate them by hand.
