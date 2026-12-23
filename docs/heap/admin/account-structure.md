---
title: Projects and environments
summary: A project is a separate workspace with its own definitions and charts; the environments inside it keep production and test data apart. Every snippet and API call names one environment by ID.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.heap.io/pricing
    quotes:
      - "A project is the workspace in which you collect and analyze the data from your app or website."
      - "If your company has multiple products, we recommend opening a separate project workspace for each of them."
      - "3 (Add-on More)"
      - "Projects & Environments"
  - url: https://developers.heap.io/docs/frequently-asked-questions
    quotes:
      - "by creating a new project, requiring the re-creation of any events, charts, or other analysis objects you may want to use"
      - "create a new environment within an existing project"
      - "still allows you to compare it against existing data collection and ensure events, charts, and other analysis are working as expected"
  - url: https://developers.heap.io/docs/web
    quotes:
      - "replace YOUR_APP_ID with the app ID of the environment to which you want to send data"
      - "be sure to use the app ID that corresponds to the environment in Heap you want to send data to"
      - "it will be listed in brackets (ex: us-east-1)"
  - url: https://developers.heap.io/docs/install-heapjs
    quotes:
      - "The ID will be listed under the environments section."
  - url: https://developers.heap.io/reference/user-deletion
    quotes:
      - "The user deletion API checks all environments in your account for a matching user and deletes their records and data."
      - "Using any other environment id in the request will result in an Unauthorized response."
  - url: https://developers.heap.io/reference/track-1.md
    quotes:
      - "The environment ID corresponding to one of your environments."
  - url: https://developers.heap.io/reference/identify-1.md
    quotes:
      - "The environment ID of your Main Production project."
  - url: https://developers.heap.io/reference/identify
    quotes:
      - "no two users in one environment may share the same identity"
  - url: https://developers.heap.io/reference/add-user-properties.md
    quotes:
      - "The environment ID of your Main Production project."
order: 2
---

| Level | What it separates |
|---|---|
| **Project** | A whole workspace. A new project starts empty: events, charts and other analysis have to be created again[^2] |
| **Environment** | Data inside a project, such as production and staging. Existing events and charts can be used on the new data[^2] |

Identities are unique within one environment,[^8] so the same customer in two environments is two user records.

## How to split your data

Use **one project with a production and a development environment** for one product. That keeps test traffic out of reports while your event definitions work in both. Check first that you can add the second environment: the pricing table has one row for "Projects & Environments", and it says 1 for Free and Growth.[^1] Put the marketing site, the web app and the mobile apps in the same environment if you want to follow a person from first visit to customer.

Use **separate projects** for separate products. Heap recommends one for each.[^1] The cost is that nothing is shared between them, and [your plan](doc:heap/admin/plans) limits how many you can have.[^1]

## Find the ID

Open [[fact:heap#projects_path]] and click the project. The IDs are in its environments section.[^4] The project picker shows which data center the account uses, for example `us-east-1`.[^3]

Heap uses the names **app ID** and **environment ID** for the same kind of number, and which one you need depends on the job:

| Job | ID |
|---|---|
| The web snippet | The environment that should receive the data[^3] |
| Server-side Track | The environment that should receive the event[^6] |
| Server-side Identify and Add User Properties | Main Production, according to Heap's reference[^7][^9] |
| User Deletion API | Main Production only; any other ID returns `Unauthorized`. The deletion then covers every environment in the account[^5] |
