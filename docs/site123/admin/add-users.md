---
title: Add and remove users
summary: "Invite staff by email under Settings > Staff, and click Disable to take their access away."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/support/3221372-add-staff-members-to-your-website
    quotes:
      - "Click Settings and select Staff."
      - "Click Add New Staff Member."
      - "Enter the staff member's email address."
      - "Once they accept, your website will appear in their account dashboard under their Staff group."
      - "If they don't, they can create one directly from the invitation email."
      - "reCAPTCHA verification is required when adding or editing staff members."
      - "The number of staff members you can add depends on your subscription plan."
      - "You cannot restore staff members you previously removed"
      - "To add more staff members, you'll need to upgrade your subscription plan."
      - "Find the staff member you want to remove.\nClick Disable."
      - "change the top filter from Active to Disabled"
      - "When you re-enable a staff member, their previous permissions are restored."
      - "Hide the staff member from the website and interface"
  - url: https://www.site123.com/support/5479485-set-up-webhooks
    quotes:
      - "modify the URL, change the topic, disable the webhook, or delete it entirely"
  - url: https://www.site123.com/support/2020016-group-websites
    quotes:
      - "Edit Managers to share access with others."
order: 2
---

SITE123 calls the people who help run a site staff members.

## Add someone

1. Open the website and go to **Settings > Staff**.
2. Click **Add New Staff Member**.
3. Enter their email address and save.[^1]
4. In the staff list, click **Edit** next to the name and [choose what they may do](doc:site123/admin/roles).

They receive an email. Once they accept, the site appears in their own dashboard under **Staff**. Someone without a SITE123 account can create one from the invitation.[^1]

Adding or editing staff requires a reCAPTCHA check.[^1] If the form will not save, try a browser without a script blocker.

## Remove someone

1. In the dashboard, go to **Settings > Staff**.
2. Find the person and click **Disable**.[^1]

To bring them back, change the filter at the top of the list from **Active** to **Disabled** and click **Enable**. Their old permissions return with them,[^1] so review those if the job has changed.

When someone leaves, also look at what they set up. Under **Settings > Webhooks**, check for any [webhook](doc:site123/troubleshoot/events-not-firing#confirm-orders-and-forms-with-a-webhook) that sends orders or form entries to an address of theirs, and disable or delete it.[^2] If the site is in a group, check **Edit Managers** on the group too, since that shares access separately from the staff list.[^3] Access to Google Analytics, Tag Manager or an ad account has to be removed in those tools.

## If you cannot add anyone

Each plan has a limit on staff members, but the help page does not give the numbers. At the limit you can neither add new people nor restore ones you removed earlier.[^1] SITE123's answer is to upgrade. It does not say whether disabling someone frees a place, so try that first.

## Staff who only take bookings

The staff list also feeds the booking tool, where a staff member can have working hours. That is why the form has availability settings, including one that hides the person from the website.[^1] You can ignore them for someone who only edits the site.
