---
title: Delete data
summary: Clarity cannot delete one recording or one person's data; the only way to remove collected data before it expires is to delete the whole project, which cannot be undone.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/getting-started
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
order: 4
---

Clarity has no delete button for a recording, a session or a visitor. Microsoft's FAQ says that to delete a specific user's data you must delete the entire project. Otherwise data expires on its own: recordings after [[fact:microsoft-clarity#playback_retention]], heatmap and dashboard data after [[fact:microsoft-clarity#long_retention]].

Plan for this before you record anything sensitive. [Masking](doc:microsoft-clarity/setup/masking) is the only protection, because what reaches Clarity stays there until it expires.

## Delete a project

You must be an Admin.

1. Go to **Settings → Overview** and select **Delete this project**, or select the delete icon on the project in the **Projects** page.
2. Confirm **Delete**.

The project and all its data go for every member, and Microsoft cannot restore it. To start recording again, create a new project and replace the tag on your site with the new one.

## Requests from individuals

Clarity's FAQ says it acts as a data controller under the GDPR and refers to the Microsoft Privacy Statement for how Microsoft handles personal data. Because you cannot remove one visitor's data yourself, agree with your privacy team how you will answer erasure requests before you install Clarity.
