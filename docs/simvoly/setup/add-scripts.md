---
title: Add scripts and tags
summary: Simvoly has a custom code area in the website settings. Its public help does not document it, so check each menu name against your own account.
status: imported
sources:
  - https://help.simvoly.com/
  - https://wisernotify.com/help/install-pixel-code-on-simvoly-site/
order: 1
---

Simvoly's public help center has no article about custom code. The steps below follow a guide from a company whose script is installed on Simvoly sites. They could not be checked in a live account.

## Every page of a website

1. Open the website in the Simvoly editor and go to **Website Settings**.
2. Open **Custom Code**.
3. Paste the script in **Custom Head Markup**.
4. Click **Save**, and publish if the editor asks for it.

```html
<script async src="https://example.com/tag.js"></script>
```

If there is also a field for body code, use it only when the tool's instructions ask for that.

## Things to check in your account

Ask Simvoly support, or test on a spare page, before you rely on any of these:

- **Funnels.** A project can hold websites and funnels. Find out whether the website's code also runs on funnel pages. If not, every funnel needs its own copy.
- **Single pages.** Look for a custom code option in the page's own settings.
- **Checkout.** Test whether the script runs on the checkout and thank-you steps.
- **Plan.** Confirm that your plan includes custom code. The price page does not mention it.
- **Built-in fields.** If there is a field for your tool's ID, use that or the custom code, never both.

White-label accounts can show other names and a different design, because the reseller controls the branding.

## Check that it works

1. Open the published address in a private window, not the editor's preview.
2. View the source and search for the script's domain. It should appear once.
3. Click through to another page, and through each funnel step. In the browser's Network panel, confirm that the script loads or reports again each time.
