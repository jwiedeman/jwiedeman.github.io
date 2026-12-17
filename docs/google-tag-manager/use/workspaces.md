---
title: "Workspaces"
summary: "Keep separate sets of changes apart, update a workspace when someone else publishes, and resolve conflicts."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://support.google.com/tagmanager/answer/7059647
  - https://support.google.com/tagmanager/answer/6107163
  - https://support.google.com/tagmanager/answer/17079602
order: 6
---

A workspace is a draft. Every change is made in one, and publishing turns one into a [version](doc:google-tag-manager/use/publish). Free accounts can have [[fact:google-tag-manager#free_workspaces]] at a time, counting the default. Tag Manager 360 has no limit.

Think of it as a branch, not a folder. When a workspace is published it is deleted, and a fresh default workspace takes its place.

## When to make a new one

- Two people are working at once. In a shared workspace, whoever publishes first publishes the other's half-finished work.
- A large change is waiting for approval and small fixes must continue.
- You want to try something and throw it away.

One-person containers can stay in the default workspace.

## Create or switch

Click the workspace name in the left menu. Add one with **+**, and give it a name and description; both become the suggested version name later. If you have only ever used the default, the same screen is under **Overview → Pending changes → Manage Workspaces**.

## Someone else published first

Your workspace is now out of date. GTM says so and offers **Update Workspace**, which brings in the newer version. Do it soon: the more versions you are behind, the more conflicts you may have to resolve at once.

If both of you changed the same item, GTM reports a conflict. For each one, choose **ignore** (keep yours) or **copy** (take theirs). Keeping yours overwrites the other person's published change when you publish, so ask them first. Then preview again: the combined result has never been tested.

## Free-account habits

With only [[fact:google-tag-manager#free_workspaces]], an abandoned workspace blocks a colleague. Publish or delete workspaces when the work ends. If an agency and an internal team share a container, give each one a named workspace and keep the default for urgent fixes.
