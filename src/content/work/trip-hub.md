---
# Facts from the private repo's README and docs/muse.md. Screenshots are of a
# local copy with a made-up trip.
order: 8
group: own
size: phone
title: Trip Hub
meta: Live

claim: >-
  A trip planner for a couple, a family, or a small group. An AI assistant can
  fill in the plan, and its changes wait until someone on the trip approves them.
links:
  - label: Open the app
    href: https://trip-hub-orcin.vercel.app

image:
  src: ../../assets/work/trip-hub-day.webp
  alt: >-
    Trip Hub on a phone: a sample five-day Lisbon trip, open on Saturday, with a
    castle visit at 9:30 and lunch at 12:30.
  caption: One day of a sample trip.

problem: >-
  A trip’s details end up scattered across email confirmations, map pins, notes,
  and spreadsheets. They are hardest to find while you are traveling.
howItWorks:
  - >-
    The trip is planned day by day and carried on the phone. A Today screen shows
    what is next, how to get there, and what still isn’t booked.
  - >-
    An AI assistant called Muse can research the trip and suggest changes. It can
    see and change only what its owner can. Each suggestion waits in an Inbox
    that shows the old and new values. Packing lists are low-risk, so those
    changes apply right away.

featuresTitle: What it does
features:
  - name: Days
    text: >-
      Flights, hotels, activities, and meals in order, with stops on a map and
      ratings and opening hours for each place.
  - name: Passport
    text: Confirmation codes, tickets, and travel documents, searchable in one place.
  - name: Money
    text: >-
      The trip’s budget against what is planned, by category and per person.
      A yearly page adds up every trip.
  - name: Packing
    text: >-
      Lists by person and bag. Bring items over from an earlier trip, or from a
      list of things you always pack.
  - name: Inbox
    text: >-
      Approve the assistant’s suggestions one at a time or all together. A phone
      notification says when new ones arrive.
  - name: Private by default
    text: You see your own trips, your household’s, and the ones you are invited to.
shots:
  - src: ../../assets/work/trip-hub-inbox.webp
    alt: The Inbox, with three suggested changes to a sample trip waiting for approval.
    caption: Suggestions wait for approval.
  - src: ../../assets/work/trip-hub-money.webp
    alt: The Money tab of a sample trip, with $2,451 planned of a $4,200 budget.
    caption: The budget against what is planned.

autonomy:
  title: An agent works here, within rules
  paragraphs:
    - >-
      An agent can research a trip and propose changes to the plan. Its changes
      wait in an inbox until someone on the trip approves them, except
      packing-list additions, which apply right away. The split is deliberate:
      changes that are trivial and reversible apply on their own, and changes
      that matter wait for a person.
    - >-
      The shared plan stays current for every traveler on the trip, with nobody
      playing coordinator.
---
