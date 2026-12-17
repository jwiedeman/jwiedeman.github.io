---
title: Add and remove users
summary: Open Configure, then Users, click New User, choose Admin or Regular and a group; edit or remove people from the same list.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/docs/users-and-group
  - https://www.woopra.com/pricing
order: 3
---

1. Open [[fact:woopra#users_path]] (the **New User** button is at the top right).
2. Enter the person's email.
3. Choose **Admin** or **Regular User**. See [Roles](doc:woopra/admin/roles).
4. Choose a group, which sets the reports and data they can see.
5. Save.

Pro includes [[fact:woopra#pro_seats]] seats; Woopra adds more on request.

## Change access

Click the person's name in the Users list and change the type or group. To change what a whole team sees, edit the group under [[fact:woopra#groups_path]] instead.

## Remove someone

Open the person from the same Users list and remove them. Woopra's help pages describe adding and editing users but not the removal screen, so the button's name is not confirmed here.

When someone leaves, also check:

- triggers that email or notify them, which keep running,
- webhooks and integrations they connected with their own credentials,
- secure tracking credentials or API keys they knew. Woopra lets you generate a new tracking username and password in the app.

## Agencies

Give each agency person their own login, as a Regular user in a group limited to the reports they need, and hide sensitive properties for that group.
