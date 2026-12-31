---
title: Plan the implementation
summary: "Mixpanel recommends implementing in sprints of one to three weeks, each with three steps: plan, implement, launch. What to decide first, who does what, and when to hire a certified partner."
status: proven
checked: 2026-12-30
sources:
  - url: https://docs.mixpanel.com/guides/strategic-playbooks/onboarding-playbook.md
    quotes:
      - "We recommend an iterative 3-step sprint approach to implementing Mixpanel, with each sprint ranging between 1 to 3 weeks."
  - url: https://docs.mixpanel.com/docs/set-up-mixpanel/get-your-data-in.md
    quotes:
      - "Most rework in this phase traces back to two early choices: tracking too much, and waiting to decide how you'll identify each person until data is already flowing."
      - "Write down the five to 10 questions you want answered first, then pick a handful of events that answer them."
      - "One event with properties beats one event per item."
      - "with the object first and the action second"
      - "Once a user ID is set, it can't be changed."
      - "Make one project for testing and one for your real data."
      - "Then build one report from your development data that answers a top question."
      - "Set up alerts so you hear about drops or spikes before your team does."
      - "You can set Mixpanel up with an AI coding agent or by following the steps yourself."
      - "Your agent reads your codebase, suggests events, and adds the SDK. You review every change."
      - "compare what arrives with what you tested"
  - url: https://docs.mixpanel.com/docs/what-to-track.md
    quotes:
      - "We recommend starting with just 2 events"
      - "Value moments are often the use of important features or taking a critical action."
  - url: https://docs.mixpanel.com/docs/set-up-mixpanel/configure-your-account.md
    quotes:
      - "If your only owner leaves, you'll need to contact Support to get a new one, so name a second owner now."
      - "Pick a person or a small group to decide how events get named, described, and approved as your team grows."
      - "It usually involves the team that manages your company's sign-in, so it can take longer than the rest of this phase."
  - url: https://mixpanel.com/partners/experts
    quotes:
      - "All consultancies, agencies, and freelancers in our directory have been trained by Mixpanel and earned a Certified Partner badge."
      - "Mixpanel will do all the work to match you with the best Certified Partners."
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
    quotes:
      - "The project API secret is deprecated and will be retired on March 3, 2027."
  - url: https://docs.mixpanel.com/docs/response-times.md
    quotes:
      - "| Growth | 24 hours | 48 hours | 24 x 5 |"
      - "| Free | 48 hours | N/A | 24 x 5 |"
  - url: https://mixpanel.com/pricing/
    quotes:
      - "Free – Not available; Growth – Up to 5 per project; Enterprise – Available."
order: 1
---

To implement Mixpanel, work in short sprints of three steps: plan, implement and launch. Mixpanel recommends one to three weeks for a sprint, then another to add more tracking.[^1] For a small site, the code is the short part. Choosing events and a user ID takes the thought.

## Decide before anyone writes code

Mixpanel says most rework comes from two mistakes: tracking too much, and settling late on how to identify people.[^2]

| Decision | What to choose | Why it is hard to change |
|---|---|---|
| User ID | A permanent ID from your database | A user ID cannot be changed once set[^2] |
| Region | US, EU or India | [Fixed when the project is created](doc:mixpanel/setup/install#1-create-projects-and-copy-the-token) |
| Projects | One for testing, one for real data[^2] | Test events in the real project stay in its reports |
| Where events are sent from | Server for what must be exact, browser for the rest | Moving later changes the counts. See [server-side tracking](doc:mixpanel/setup/server-side) |
| Consent | Whether the SDK waits | It has to be right on [the first page view](doc:mixpanel/setup/consent) |

## Choose the first events

Write down the five to ten questions you want answered, then pick a handful of events that answer them.[^2] If that is too much, start with two: the sign-up, and one "value moment", the action that shows someone got what they came for.[^3]

Name each event with the object first and the action second, such as `item_added_to_cart`, and use one event with properties instead of one event per item.[^2] Keep the list somewhere the developer can build from:

| Event | Sent when | Properties | Sent from | Question it answers |
|---|---|---|---|---|
| `sign_up_completed` | The account is saved | `method`, `source` | Server | Which channel brings accounts? |
| `item_added_to_cart` | The button succeeds | `item_id`, `price`, `quantity` | Browser | Where do buyers drop out? |
| `purchase_completed` | The payment clears | `order_total`, `coupon` | Server | What does each channel earn? |

If an event has nothing in the last column, leave it out. It would still be [billed](doc:mixpanel/admin/plans).

## Build, check, launch

1. [Install the SDK](doc:mixpanel/setup/install) with the test project's token.
2. Send the first events and [identify users](doc:mixpanel/setup/user-id) at the same time, not in a later release.
3. Walk through the main flows and build one report from test data that answers a top question.[^2] A missing property shows up here, while it is still cheap to fix.
4. Switch to the production token, release, and compare what arrives with what you tested.[^2]
5. Set alerts for drops and spikes.[^2] They need a paid plan, and Growth allows five per project.[^8]

Mixpanel also offers a route where an AI coding agent reads your code, proposes events and adds the SDK, and you review each change.[^2] Make the decisions above first either way.

## Who does what

- **Owners:** name two. If the only one leaves, Mixpanel support has to appoint another.[^4]
- **Someone in charge of the data:** one person or a small group who decides how events are named and approved.[^4]
- **A developer** for the SDK, identity and server events.
- **Whoever runs single sign-on,** if you use it. Ask early, because it can take longer than the rest of the account setup.[^4]

## When to pay for help

Mixpanel does not have to be set up by a specialist. Outside help makes sense if you are migrating history from another tool, joining web, app and server users, or repairing a project whose numbers nobody trusts.

Mixpanel keeps a [directory of certified partners](https://mixpanel.com/partners/experts), which it says it has trained, and will match you with one.[^5] It shows no standard prices, so ask for a quote. Whoever you hire, ask for these in writing:

- the tracking plan, as a file you keep
- test results from the development project, event by event
- how users are identified, and what happens at log-out
- access through [roles](doc:mixpanel/admin/roles) you can remove, not a shared login
- [service accounts](doc:mixpanel/admin/account-structure#keys) for integrations, since project API secrets are retired on March 3, 2027[^6]

Do not count on support to build it for you. The published target for a first reply to a critical issue is 48 hours on Free and 24 hours on Growth. Free has no target for ordinary questions.[^7]
