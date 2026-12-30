---
title: Delete recordings, surveys and user data
summary: Deleting a Hotjar recording removes its session from heatmaps. Removing a saved heatmap or an attribute leaves the underlying sessions intact.
status: proven
checked: 2026-12-29
sources:
  - url: https://help.hotjar.com/hc/en-us/articles/36819965163537-How-to-Delete-Collected-Data
    quotes:
      - "immediately makes your Hotjar data unavailable"
      - "Click on the checkbox at the beginning of the row."
      - "Select Delete to confirm the deletion."
      - "Click Select all recordings to delete all the Recordings related to the filter you have set."
      - "three dots on the far right of the survey response and select Delete response"
      - "three dots to the right of a survey widget you'd like to delete, and select Delete"
      - "Surveys can be deleted by Team Members with a Read & Write access or higher"
      - "vertical ellipsis menu next to the heatmap name and then clicking Remove"
  - url: https://help.hotjar.com/hc/en-us/articles/36819991007505-How-Long-Does-Hotjar-Keep-My-Data
    quotes:
      - "This process takes up to 30 days in total and all data is hard deleted."
      - "the process starts and the data is not retrievable"
      - "soft deletion which can take up to 7 days"
      - "This process takes a total of 30 days"
      - "They can only be deleted manually by an admin in your organization."
      - "if you delete one or more recordings, the deleted session data will no longer appear in Heatmaps"
  - url: https://help.hotjar.com/hc/en-us/articles/36820022769425-Understanding-the-User-Lookup-Tool
    quotes:
      - "Only team members with Account Owner, Admin, or Write permissions"
      - "select Settings from the drop-down menu"
      - "Click on the User Lookup tab"
      - "look up both the DATA SUBJECT USER ID and DATA SUBJECT EMAIL"
      - "User IDs are searched on a per-site-basis"
      - "User IDs sent through the Identify API are case-sensitive"
      - "allow up to 24 hours to receive the results via email if any are found"
      - "a report which allows you to view and delete the data connected with the user"
      - "Personal information shown within Heatmap screenshots and Recordings are not linked to the User Lookup feature."
  - url: https://help.hotjar.com/hc/en-us/articles/36820006120721-Identify-API-Reference
    quotes:
      - "Deleting a User Attribute will not remove it from any existing sessions or responses containing it."
      - "only be removed from filtering and targeting"
      - "remove the deleted User Attribute from all Identify API calls, otherwise, it will reappear"
      - "wait 7 days before the attribute can be re-created"
order: 4
---

Check the selected site and filters before confirming. Deleted recordings and survey data become unavailable immediately.[^1] Hotjar can take up to 30 days to finish erasing the data, but you cannot retrieve it during that period.[^2]

## Delete a recording or survey

Choose the narrowest action that covers the data you want to remove.[^1]

| Target | Action |
|---|---|
| One recording | Select the checkbox on its row and choose **Delete**. |
| Matching recordings | Set a filter, check the box above the list and choose **Select all recordings**. Verify the filter before deleting. |
| One response | Open **⋯** on the response and select **Delete response**. |
| Whole survey | With Read & Write access or higher, open **⋯** beside the survey and select **Delete**. |

Hotjar's deletion guide lists Read & Write for surveys,[^1] while its retention guide specifies an Admin.[^2] If the control is missing, ask an Admin to handle the deletion.

To remove a saved heatmap from the sidebar, choose **⋯ → Remove**.[^1] To remove a session from the heatmap itself, delete its recording.[^2]

## One person's data

Hotjar permits Account Owners, Admins and users with Write access to run User Lookup.[^3]

1. Open the account menu and select **Settings → User Lookup**.
2. Search by email. If you send [user attributes](doc:hotjar/setup/user-attributes), also search for the exact case-sensitive user ID on each relevant site.
3. Allow up to 24 hours for an email if there are matches. Review the report before deleting linked data.

User Lookup cannot find an email that appears only in a page captured by a recording or heatmap screenshot.[^3] An empty report therefore cannot establish that the address never appeared on screen.

## Delete an attribute

Deleting an attribute removes it from filters and targeting. Existing sessions and survey responses retain the value. Remove the attribute from every Identify call to prevent it from reappearing. Hotjar requires a seven-day wait before recreating it.[^4]

## Delete a site, organization or account

Hotjar starts with a soft deletion lasting up to seven days. That period is part of the 30-day deletion process.[^2]
