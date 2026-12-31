---
title: Delete data
summary: Clarity cannot delete one recording or one person's data; the only way to remove collected data before it expires is to delete the whole project, which cannot be undone.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "You need to delete the entire project to delete user's data."
      - "Currently, you can't delete or download specific recordings."
      - "You can't delete data without deleting the project."
      - "Clarity can't restore deleted projects. You need to create a new project and add the new tracking code to your webpage."
      - "operates as a data controller in accordance with applicable privacy requirements"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
    quotes:
      - "Playback data is retained for 30 days."
      - "Heatmaps data is retained for 9 months."
      - "data shown on the Clarity portal or aggregated data per page on the website"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/getting-started
    quotes:
      - "You can delete a project only if you are an Admin of the project."
      - "Go to the Settings tab and select Overview."
      - "Select Delete this project. Optionally provide feedback and confirm Delete on the pop-up window."
      - "Select the Delete icon on the project."
      - "Deleting a project will remove it completely for all team members. You will not be able to undo this action."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
    quotes:
      - "Masking changes can't be applied retroactively."
order: 4
---

In Microsoft Clarity you cannot delete a single recording, and to delete one user's data you must delete the entire project.[^1] Otherwise data expires on its own: recordings after [[fact:microsoft-clarity#playback_retention]], heatmap and dashboard data after [[fact:microsoft-clarity#long_retention]].[^2] Some recordings last longer; see [retention](doc:microsoft-clarity/reference/limits#retention).

Plan for this before you record anything sensitive. [Masking](doc:microsoft-clarity/setup/masking) works only on new recordings,[^4] so what has already reached Clarity stays there until it expires.

## Delete a project

You must be an Admin.[^3]

1. Go to **Settings → Overview** and select **Delete this project**, or select the delete icon on the project in the **Projects** page.
2. Confirm **Delete**.

The project goes for every member, and the action cannot be undone.[^3] Microsoft cannot restore it. To start recording again, create a new project and replace the tag on your site with the new one.[^1]

## Requests from individuals

Clarity's FAQ says it operates as a data controller.[^1] Because you cannot remove one visitor's data yourself, agree with your privacy team how you will answer erasure requests before you install Clarity.
