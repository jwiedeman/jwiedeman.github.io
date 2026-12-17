---
title: Projects and environments
summary: A Heap account has projects for separate datasets and environments inside each for production and test data; the Main Production environment's ID is also the account's app ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271831324945-Projects-Environments
  - https://help.heap.io/hc/en-us/articles/37272000762897-What-s-the-difference-between-the-app-ID-and-env-ID-in-Heap
  - https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
  - https://help.heap.io/hc/en-us/articles/37271973357329-How-do-I-delete-data-from-Heap
order: 2
---

| Level | Holds | Shares |
|---|---|---|
| **Account** (app) | Teammates, roles, SSO, billing | |
| **Project** | One independent dataset | Nothing with other projects |
| **Environment** | Data for one project, such as Production or Development | Event, segment and chart definitions with its project's other environments, but not data |

New accounts get one **Main** project with **Production** and **Development** environments.

## IDs

- **Environment ID:** used in the snippet and for Heap Connect. Each environment has one.
- **App ID:** the account's ID, used for teammates, SSO and the user deletion API. It is the same number as the Main Production environment ID.

Find both in [[fact:heap#projects_path]], under **Environments** in the project's details.

## How to split data

| Setup | Use when |
|---|---|
| One project, Production only | Marketing site, web app and mobile apps of one product, so you can follow a person from visit to customer (needs a shared identity) |
| One project, several environments | Separating production from development or staging; or regional sites that share definitions but not data |
| Several projects | Unrelated products with different users and definitions |

Reports cannot combine environments or projects inside Heap; Heap Connect to a warehouse can.

## Teams

Admins can group teammates into **teams** (Account → Manage → Teams) and give a team access to a set of projects.

## Fixing a wrong install

If a site sent data to the wrong environment, the usual fix is to delete that environment and create a new one. The Main Production environment cannot be deleted; contact support.
