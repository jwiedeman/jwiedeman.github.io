---
title: Events not firing
summary: Directus sends no visitor events itself. Check previews, values missing from the API response, and the flows that send events from the server.
status: proven
checked: 2026-12-22
sources:
  - url: https://directus.com/docs/guides/connect/relations
    quotes:
      - "By default, Directus returns only the primary key of a related item"
  - url: https://directus.com/docs/guides/auth/access-control
    quotes:
      - "it will always be returned with the value null if not allowed in the given context"
  - url: https://directus.com/docs/releases/breaking-changes/version-11
    quotes:
      - "If you are requesting fields that do not exist anymore, your requests will throw an error."
  - url: https://directus.com/docs/guides/flows/triggers
    quotes:
      - "If you create items in a single request, the flow will trigger once for each item."
      - "$trigger.payload excludes default values the database applies on insert"
      - "This pauses the transaction and passes the payload to your flow"
      - "Actions do not block the event."
  - url: https://directus.com/docs/guides/flows/operations
    quotes:
      - "no access to the file system and no ability to do network requests"
      - "This operation makes a request to another URL."
      - "If a field is missing from the payload (rather than being explicitly null), the condition takes the reject path regardless of the operator."
  - url: https://directus.com/docs/guides/flows
    quotes:
      - "Accessible from the sidebar, logs store information for each flow execution."
      - "Selects whether the flow should be tracked in both the activity log and the flow's logs, only in the activity log, or neither."
      - "Sets the flow to active or inactive."
  - url: https://directus.com/docs/configuration/security-limits
    quotes:
      - "If any entry is invalid, Directus logs a warning and denies every outbound request."
  - url: https://directus.com/docs/licensing/overview
    quotes:
      - "Collections, flows, and users deactivated through the resolution flow get the inactive-license status"
  - url: https://directus.com/docs/guides/content/visual-editor/studio-module
    quotes:
      - "The Visual Editor loads your live website in an iframe."
  - url: https://directus.com/docs/releases/breaking-changes/version-12
    quotes:
      - "Collections and flows deactivated through the licensing resolution flow now get the inactive-license status instead of inactive"
order: 2
---

A page view or click is sent by your front end, so a missing one is a front-end fault. Use the general checks in [events not firing](doc:concepts/tracking/events-not-firing), and [single-page apps](doc:concepts/tracking/spa-tracking) if only the first page of a visit is counted. This page covers what Directus adds.

## You are testing in a preview

The Visual Editor and Live Preview show your real site inside the Data Studio.[^9] If you followed our advice to [skip tags there](doc:directus/setup/add-scripts#keep-editors-out-of-your-data), nothing should fire. Test on the public address in a private window.

## The event arrives with missing values

| You see | Cause | Fix |
|---|---|---|
| A number or UUID in place of an author's name | Relations return only the key by default[^1] | Request `fields=title,author.name` |
| `null` in a field that has a value | The visitor may not read that field in this case[^2] | Change the policy, or do not send the field |
| Nothing from the API at all | A requested field no longer exists, which makes the whole request fail[^3] | Correct the `fields` list |

It may work for you and fail for visitors, because you are logged in and they use the Public role. Repeat the API request without a token to see what they get.

## A flow does not send its event

Flows can send events from the server, for example when a form entry is saved. The browser is not involved, so [send the visitor's own identifier](doc:concepts/tracking/measurement-protocol#carry-the-browsers-identity-to-the-server) with the form.

Check these in order:

1. **Status.** The flow must be active.[^6] One that was switched off to fit a license limit has the status `inactive-license`,[^8] or plain `inactive` before 12.8.[^10]
2. **Logs.** Open the flow and look at its logs in the sidebar. If there is no entry, the trigger did not match, or tracking is turned off for that flow.[^6]
3. **Operation type.** Run Script cannot make network requests. Use **Webhook / Request URL**.[^5]
4. **Missing fields.** On `items.create`, `$trigger.payload` leaves out values that the database fills in, such as a default status.[^4] A condition on a field that is missing always fails.[^5] Add a Read Data operation with `{{ $trigger.key }}` first.[^4]
5. **Blocked requests.** One invalid entry in `IMPORT_IP_DENY_LIST` makes Directus refuse every outgoing request. The server log has a warning.[^7]

Choose the **Action (Non-Blocking)** type for tracking. **Filter (Blocking)** holds up the save until the flow ends,[^4] so a slow analytics server would delay the form.

If you get more events than form entries, look for bulk imports. Creating several items in one request runs the flow once for each.[^4]
