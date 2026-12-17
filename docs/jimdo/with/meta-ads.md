---
title: Meta Pixel on Jimdo
summary: On the Website Builder the pixel comes only through the Facebook for Business connection, set up with a Facebook login rather than a pasted ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.jimdo.com/hc/de/articles/45335143115665-Wie-verbinde-ich-Facebook-for-Business-mit-meiner-Jimdo-Website
  - https://support.jimdo.com/hc/de/articles/50475367517073-Eigenen-Code-oder-externe-Widgets-im-Jimdo-Website-Builder-einf%C3%BCgen
---

The Jimdo Website Builder has no pixel ID field and accepts no code. The pixel arrives as part of **Facebook for Business**, together with the product catalog and the shop on your Facebook page. Whether you have it depends on your plan.

1. In the dashboard, go to **Marketing → Facebook & Instagram** and click **Connect**. Allow pop-ups if nothing opens.
2. Sign in with a Facebook profile that manages the right business account.
3. Follow the steps and choose the pixel you want to use.

Product changes take about 30 minutes to reach the catalog.

## Limits

- **You depend on a person's login.** If that profile loses access to the business account, check the connection.
- **The shop is limited by country.** Jimdo lists eleven countries in Europe, among them Germany, Switzerland, France and the United Kingdom. Austria is not on the list.
- **The events are not documented.** Jimdo does not say which ones it sends or whether it uses the Conversions API. Use Test Events in Meta Events Manager to find out, before you build a campaign on them.
- **No custom events.** There is no way to add code.

On Jimdo Creator you can [paste the pixel code](doc:jimdo/setup/add-scripts). Jimdo's cookie banner may not control code that you paste, so test it with cookies declined.
