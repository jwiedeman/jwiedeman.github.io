---
title: "Tag Manager 360"
summary: "What the paid edition adds, how approvals and zones work, and what free accounts can do instead."
status: proven
checked: 2026-12-23
sources:
  - url: https://marketingplatform.google.com/about/tag-manager-360/compare/
    quotes:
      - "sign up for free or talk to a sales representative to get started"
      - "Workspaces for concurrent tagging projects 3 Unlimited"
      - "Approval workflows N/A"
      - "Zones for large-scale implementations and to controlled access to tagging N/A"
      - "Self-service Help Center and community forums Services, support and SLAs provided by Google and global partner network"
  - url: https://support.google.com/tagmanager/answer/6377366
    quotes:
      - "Tag Manager 360 also includes a service level agreement that covers container serving, configuration interface availability, and access to dedicated support specialists."
      - "Tag Manager 360 is integrated with Google Marketing Platform"
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "This feature is only available in Google Tag Manager 360, which is included in the Google Marketing Platform."
      - "You can assign user group permissions for an organization and for individual product accounts within the organization."
      - "Publish: The user has full rights to create versions, workspaces, make edits, and publish."
      - "Edit: The user has rights to create workspaces and make edits but not create versions or publish."
  - url: https://support.google.com/tagmanager/answer/6107163
    quotes:
      - "Users with Edit access or higher will see an additional option to request approval to publish changes that they have made."
      - "Click Submit. Select Request Approval. Optional: Click Choose Approver"
      - "Any user with Approve or Publish access can take action on the request"
      - "Click Approve to approve the request, Send Back to deny the request and have the original submitter make further edits, or Withdraw to cancel a request."
      - "These items will include requests to publish workspaces, approve External Account Links, and add tags pushed from Campaign Manager 360."
      - "container owners may choose to grant Publish access to a smaller set of more experienced users"
      - "Tag Manager maintains a publish history, so you can see when versions were live and who published them."
  - url: https://support.google.com/tagmanager/answer/7647043
    quotes:
      - "A zone allows you to link additional Tag Manager containers when your main container loads"
      - "You can configure zone boundaries that define the pages on which the zone is active, and restrict the types of tags that a zone can fire."
      - "Variable types: All allowed except custom JavaScript Script and iframe tag types: None allowed Pixel types: None allowed Sandboxed script types: None allowed."
      - "Optional: Use the Type Restrictions toggle to specify which types of tags, triggers, or variables linked containers are allowed to fire."
      - "You can enter the ID of any container. It does not need to be in the same account."
      - "Admins of the main container do not need or gain access to the linked containers."
      - "If the data layer event occurs before the zone has loaded, the tag will not fire."
      - "The default page view trigger is set to Initialization."
      - "Updates to the data layer of your main container may not get reflected in a linked container."
      - "If the account does not retain 360 status after the move, you can't create new zones and some functionality may be limited. However, the edit function and all runtime behavior will continue to work as before."
  - url: https://support.google.com/tagmanager/answer/9713667
    quotes:
      - "Notifications are currently available when: A version is published"
      - "Each Tag Manager user can turn on and adjust their own notification preferences."
      - "When working within a container, click Admin > Container Notifications."
  - url: https://support.google.com/tagmanager/answer/18411054
    quotes:
      - "initialize immediately upon container load (gtm.init event), right after Consent Initialization (gtm.init_consent)"
  - url: https://www.simoahava.com/analytics/guide-zones-google-tag-manager-360/
    quotes:
      - "By default, linked containers work with full capacity."
      - "To enable Type Restrictions, switch the toggle on."
order: 6
---

Tag Manager 360 is the paid edition, part of Google Marketing Platform.[^2] Google publishes no price on its comparison page; it tells you to talk to sales.[^1]

| Feature | Free | 360 |
|---|---|---|
| Workspaces at once[^1] | [[fact:google-tag-manager#free_workspaces]] | Unlimited |
| Approval requests[^1] | No | Yes |
| Zones[^1] | No | Yes |
| Users and groups managed for a whole organization[^3] | No | Yes |
| Support[^1] | Help pages and community forum | Google and its partners |
| Service agreement for container serving and the interface[^2] | No | Yes |

## Approvals

Someone with Edit access chooses **Submit → Request Approval** and can name a reviewer. Anyone with Approve or Publish can act on it under **Approvals**: approve it, or send it back with a comment.[^4] Requests for external account links and tags sent from Campaign Manager 360 arrive in the same list.[^4]

Approvals do not bind people who can publish anyway: the Publish permission needs no request.[^3] Give it to reviewers only.

### What to put in an approval request

Include the workspace name, the destination, one action that should fire the tag and one that should leave it silent. For example, a reviewer of a lead tag can repeat the [failed and successful form tests](doc:google-tag-manager/setup/track-events#test-successful-and-failed-submissions).

If another change went live during review, [update the workspace](doc:google-tag-manager/use/workspaces#someone-else-published-first) and rerun the tests. Record which changes the reviewer approved so the publisher can compare them with the release.

## Zones

A zone loads another container from inside yours, on the pages you choose. You can also limit which types of tags it may fire.[^5] An agency can then publish its own container without touching yours.

- **Type Restrictions** is an optional switch.[^5] Until you turn it on, the linked container can run everything, according to Simo Ahava's guide.[^8] Once it is on, scripts, iframes, pixels, custom templates and Custom JavaScript variables are blocked until you allow them.[^5]
- The linked container can belong to any account, and you do not get access to it.[^5]
- A tag in a zone misses events from before the zone loaded. Zones load on Initialization by default,[^5] which comes after Consent Initialization,[^7] so do not use a Consent Initialization trigger inside one.
- Data layer changes in the main container may not reach the linked one.[^5]

If an account moves to another organization and loses 360 status, existing zones keep working and can be edited, but you cannot create new ones, and Google says some functionality may be limited.[^5]

## Without paying

- **Approvals**: give editors the Edit permission, which cannot publish,[^3] and let one or two people with Publish review the workspace before submitting it.
- **Agency separation**: a second container on the page. Nothing in GTM limits what it can do, so add [page-level restrictions](doc:google-tag-manager/admin/restrict-tags).
- **Audit trail**: the version list shows who published what and when,[^4] and each user can turn on an email for every published version under **Admin → Container Notifications**.[^6]
