---
title: Plan the implementation
summary: Start an Amplitude implementation with one data source, two or three events and a written tracking plan. Which decisions are hard to reverse, how many events to track, and who should own what.
status: proven
checked: 2026-12-30
sources:
  - url: https://amplitude.com/docs/get-started/plan-your-implementation
    quotes:
      - "A successful analytics implementation starts with picking one data source, instrumenting two or three high-value events, and writing a tracking plan before you scale up."
  - url: https://amplitude.com/docs/get-started/instrumentation-prework
    quotes:
      - "event names, user identity, and project structure are expensive to change once data starts flowing"
      - "Each event you track should have no more than 20 properties."
      - "verb + noun (clicked signup) or noun + verb (signup clicked)"
  - url: https://amplitude.com/docs/get-started/select-events
    quotes:
      - "If your app has a focused feature set, you might only need to track 20 events or so. If your product is feature-rich, 200 might be more appropriate."
      - "Actions that complete a process within your product, such as a tutorial or signup process."
      - "Actions that guide a user through the main mechanics of your product."
      - "Actions that let a user make an in-app purchase."
      - "Identify those questions, and choose the events that take you there."
  - url: https://amplitude.com/docs/get-started/implementation-team-organization
    quotes:
      - "assign these three roles to members of your implementation team"
      - "The Data Governor designs your team's tracking plan and maintains your Amplitude data quality."
      - "The Instrumentation Lead is primarily responsible for instrumenting new Amplitude events."
      - "the Project Lead is usually the main point of contact between your company and Amplitude"
      - "Coordinate with your Success Manager (Growth and Enterprise plans only)"
  - url: https://amplitude.com/docs/get-started/prepare-for-production
    quotes:
      - "how many projects to send data to, how to handle user consent, and whether to route browser events through a proxy"
      - "It makes sense when you expect frequent user crossover between platforms"
      - "It makes sense when your app acts as a standalone on each platform and crossover analysis isn't important."
      - "Ad blockers in your users' browsers can drop Amplitude events."
  - url: https://amplitude.com/services
    quotes:
      - "Premium successImplementation services"
      - "We streamline onboarding processes, navigate complexities, and get you online quicker."
order: 1
---

Start an Amplitude implementation small: one data source, two or three valuable events, and a tracking plan written before you add more. That is Amplitude's own advice.[^1] The SDK can be installed quickly. The slow part is agreeing on names, identity and projects, which Amplitude calls expensive to change once data flows.[^2]

## Settle these first

| Decision | How to choose |
|---|---|
| Data region | US or EU. [Fixed with the organization](doc:amplitude/admin/account-structure) |
| Projects | One for all platforms if people move between web and app. Separate ones if each product stands alone.[^5] Add a test project in both cases |
| User ID | A permanent ID from your database, the same in every project. See [identify users](doc:amplitude/setup/user-id#choose-the-id) |
| Consent | Whether the SDK may start before the visitor agrees. See [consent](doc:amplitude/setup/consent) |
| Proxy | Needed if losing events to ad blockers would change your decisions[^5] |

The last two, with the number of projects, are the decisions Amplitude tells you to settle before release.[^5]

## How many events

Amplitude suggests about 20 for a focused app and up to about 200 for one with many features.[^3] Always include three kinds: actions that finish a process such as sign-up, actions that carry people through the main use of the product, and purchases.[^3]

Work backward from the questions you want answered in the next quarter or two.[^3] A plan can be a spreadsheet with one row for each event:

| Event | Sent when | Properties | Question it answers |
|---|---|---|---|
| `Signup Completed` | The server saves the account | `method`, `plan` | Which channel brings accounts? |
| `Report Created` | The first save succeeds | `template`, `team_size` | Do new users reach the main feature? |
| `Subscription Started` | The payment clears | `plan`, `billing_period` | What leads to payment? |

Pick one word order for names, noun first or verb first, and keep to it. Amplitude advises at most 20 properties on an event.[^2] That is advice about clarity. The [technical limits](doc:amplitude/reference/limits) are far higher.

## Order of work

1. Create the organization in the right region, then a test project and a real one.
2. [Install the SDK](doc:amplitude/setup/install) in the test project, and choose which automatic events to keep.
3. Set the user ID at login and `reset()` at logout before you add more events. Anonymous history is much harder to repair later.
4. [Send the first two or three events](doc:amplitude/setup/track-events) and look at them in a user's activity stream.
5. Build the chart each event was meant for. If it does not answer the question, fix the event now.
6. Release with the real project's API key, then add the next few events.

## Who does what

Amplitude recommends naming three people:[^4]

| Role | Job |
|---|---|
| Project Lead | Contact with Amplitude, adoption and training |
| Data Governor | The tracking plan, naming and data quality |
| Instrumentation Lead | The code, usually a senior developer |

In a small company one person can hold the first two. Do not leave the second one empty: without someone who can refuse an event, the list fills with duplicates.

A Success Manager from Amplitude comes only with Growth and Enterprise.[^4] Amplitude also sells [implementation services](https://amplitude.com/services),[^6] and that page gives no price. If you hire anyone, keep the tracking plan as your own file and give access through [roles](doc:amplitude/admin/roles), not a shared login.
