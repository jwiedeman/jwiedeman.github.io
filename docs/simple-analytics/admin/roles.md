---
title: Roles
summary: A team has six roles (Owner, Admin, Developer, Analyst, Finance Manager, Viewer), and each member sees all websites or only the selected ones.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/explained/team-roles
    quotes:
      - "every team has one owner"
      - "They have the same permissions as an admin."
      - "Admins can manage team members, adjust settings, and oversee daily operations."
      - "They can add, change, and remove goals, create, update, and delete custom views, and modify some website settings related to dashboard viewing."
      - "They can add email reports (and only remove the ones they added)."
      - "import Google Analytics data, or export raw data if it is included in the plan"
      - "they do not have permission to reset website data"
      - "They can do everything that an analyst can and more. They can add websites to the team, and modify website settings such as visibility (public/private) and custom domain."
      - "developers have the authority to reset website data"
      - "They can update billing information, manage subscriptions, and cancel them if necessary."
      - "They can view dashboards, goals, and events, but cannot edit anything."
      - "Everyone you invite gets access to all your websites at first."
      - "choose “Selected websites” without checking any website, and uncheck “Including new websites”"
  - url: https://docs.simpleanalytics.com/transfer-websites
    quotes:
      - "dashboard.simpleanalytics.com/websites/transfer"
      - "The recipient will receive an email asking them to accept or decline the transfer."
      - "The websites are transferred to the team the recipient is currently using."
order: 2
---

The roles, from the vendor's list:[^1]

| Role | Can |
|---|---|
| **Owner** | The same as an Admin. Every team has exactly one |
| **Admin** | Manage members and settings, and use every feature |
| **Developer** | Everything an Analyst can, plus add websites, make a website public or private, set a custom domain and **reset website data** |
| **Analyst** | Add, change and remove goals and custom views, change some dashboard settings, add email reports, import Google Analytics data, export raw data if the plan allows it |
| **Finance Manager** | Update billing details, manage and cancel subscriptions |
| **Viewer** | Read dashboards, goals and events |

Give the Developer role with care. A Developer can wipe a website's data, which an Analyst cannot.[^1]

## A Finance Manager sees your statistics by default

Anyone you invite starts with access to every website, whatever the role. To keep a bookkeeper out of the data, edit the member after sending the invite, choose **Selected websites**, tick none, and untick **Including new websites**.[^1]

## Hand a website to a client

A role gives access within your team. To hand the website over entirely, transfer it at `dashboard.simpleanalytics.com/websites/transfer`. The other party needs a Simple Analytics account and has to accept, and the website lands in whichever team they are using at that moment.[^2]

To invite people, see [Add a user](doc:simple-analytics/admin/add-users). What happens to keys and accounts afterwards is on [Remove a user](doc:simple-analytics/admin/remove-users).
