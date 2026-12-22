---
title: Roles
summary: Editors can publish and authors cannot. Custom roles, which can limit a person to certain content types, fields or locales, need the top plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://ejnlabs.com/technologies/contentful-security-review/
    quotes:
      - "Space roles start from five defaults, Administrator, Editor, Author, Translator and Freelancer, and only a space Administrator can edit or delete a role"
      - "anything beyond the defaults is a custom role, available only on Contentful’s Premium plan and above"
      - "is built from separate Content, Media, Environments and Permissions tabs in the role editor"
      - "Organisation roles, Owner, Admin, Developer and Member, control access to billing, apps and taxonomy at the organisation level"
  - url: https://growthx.ai/docs/product/connections/contentful
    quotes:
      - "Editor covers drafts and live publishing; **Author** covers drafts only."
  - url: https://www.weglot.com/blog/contentful-localization
    quotes:
      - "Translator roles can be restricted per locale for field‑level localization"
      - "since translators technically edit different entries rather than different locales of the same entry"
  - url: https://alpina-tech.com/cms-platforms/best-headless-cms-platforms-with-user-roles-permissions/
    quotes:
      - "Contentful custom roles can allow or deny actions on entries, content types, fields, tags and locales, on all or selected environments."
      - "the current pricing page names its top tier Enterprise, so confirm the tier with sales"
      - "Lower tiers get fixed roles only."
  - url: https://help.smartling.com/hc/en-us/articles/360000557574-Set-Up-the-Contentful-Connector
    quotes:
      - "In Contentful, go to Settings > Roles & Permissions."
      - "Click Create new role."
      - "Read - Any entry - All content types"
      - "Edit - Any entry - All content types - All fields - All locales"
      - "Leave the Content types permission unchecked."
      - "Check the Space Settings permission."
      - "Check the API keys permission."
      - "Click Save Changes."
      - "Select the environments this role should have access to."
      - "If your Contentful plan does not support custom roles, assign the Admin role to the connector user instead."
  - url: https://github.com/contentful/contentful-management.js/blob/master/lib/entities/role.ts
    quotes:
      - "'read' | 'create' | 'update' | 'delete' | 'publish' | 'unpublish' | 'archive' | 'unarchive'"
      - "Permissions for application sections"
  - url: https://support.phrase.com/hc/en-us/articles/5709656617628-Contentful-TMS
    quotes:
      - "Custom Contentful roles require direct access to the specific underlying environment the alias points to, not just the alias itself"
      - "If the alias is later repointed to a different environment, add access to the new environment as well."
  - url: https://github.com/contentful/contentful-management.js/blob/master/lib/entities/space-membership.ts
    quotes:
      - "roles: SysLink[]"
  - url: https://contentful.com/developers/docs/references/user-management-api/organization-memberships.md
    quotes:
      - "required; one of `member`, `developer`, `admin`, `owner`"
order: 3
---

A person has one role in the organization and separate roles in each space. [How access works](doc:contentful/admin/access-overview) explains the two layers.

## Organization roles

There are four: Owner, Admin, Developer and Member.[^9] They control billing, apps and other things that belong to the whole account.[^1] Give **Member** to anyone who only works on content.

## Space roles

| Role | What to know |
|---|---|
| Administrator | Manages the space. The only role that can edit or delete roles[^1] |
| Editor | Writes and publishes[^2] |
| Author | Writes drafts, cannot publish[^2] |
| Translator | Can be limited to one locale, if each entry holds all its languages[^3] |
| Freelancer | A default role. We found no reliable account of its limits, so open it in your space and read them |

A person can hold more than one role in the same space.[^8]

The Translator limit depends on your content model. If each language is a separate entry instead, a locale limit does not help, because the translator is editing a different entry.[^3]

## Custom roles

You need a custom role to say "may edit blog posts but not the settings entry". One can allow or deny actions on entries, content types, fields, tags and locales, in all environments or chosen ones.[^4]

They are only on the top plan, called Premium in most descriptions and Enterprise on the pricing page.[^1][^4] Lower plans have fixed roles only.[^4] That has a cost: an integration that needs a little more than an editor has to be made an administrator. Smartling's setup guide says to do exactly that.[^5]

To make one:[^5]

1. In the space, open **Settings → Roles & Permissions** and click **Create new role**.
2. Under **Content**, add a rule for each action, such as read, edit or publish, and say which entries, content types, fields and locales it covers.
3. Do the same under **Media** for images and files.
4. Under **Environments**, choose where the role applies.
5. Under **Permissions**, leave **Space Settings** and **API keys** off unless the job needs them.
6. Click **Save Changes**.

A role that can edit but not publish is possible because each action is separate: read, create, update, delete, publish, unpublish, archive and unarchive.[^6]

**Aliases need care.** If `master` is an alias, a custom role may need access to the environment behind it as well. Phrase, a translation vendor, found that its app does not load otherwise, and that access has to be added again each time the alias moves.[^7]

## Who can affect your tags

Tags live in your site's code, so most roles cannot touch them. The exception is a site that [reads a tag ID from an entry](doc:contentful/setup/add-scripts#tag-ids-as-content). Anyone who can publish that entry can change it, which includes every editor of the space. Keeping editors out takes a custom role. Without the plan for one, put the ID in an environment variable.

## Where this comes from

We could not read Contentful's help center for this check. The role names, limits and menu paths come from a security firm, a development agency and four companies whose products connect to Contentful. The list of organization roles comes from Contentful's API reference, and the list of actions from its code.
