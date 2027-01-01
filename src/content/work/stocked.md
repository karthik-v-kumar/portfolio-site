---
# Facts from the public repo's README and AGENT_API.md
# (karthik-v-kumar/household-tracking). Screenshots are of a local copy with
# made-up items.
order: 10
group: own
size: phone
title: Stocked
meta: Live, with public code

claim: >-
  Shared shopping lists for a household. It tracks what is in the pantry and
  puts an item on the right store’s list before it runs out.
links:
  - label: Open the app
    href: https://stocked.grok.me
  - label: View the code
    href: https://github.com/karthik-v-kumar/household-tracking

image:
  src: ../../assets/work/stocked-pantry.webp
  alt: >-
    Stocked on a phone: the pantry, with olive oil marked out and paper towels
    marked low.
  caption: The pantry, with sample items.

problem: >-
  My household kept its shopping in iPhone Reminders. We kept adding the same
  weekly items again, splitting lists by store, forgetting when bulk goods were
  running out, and losing track of when furnace and car filters were due.
howItWorks:
  - >-
    The lists, the pantry, and the filters feed each other. A pantry item marked
    low goes onto the right store’s list with one tap, and buying it restocks the
    pantry. A filter that is due with no spare goes on a shopping list too.
  - >-
    Checking off an item does not erase it. After a shopping trip you clear what
    you bought, and the usual items stay ready for next time.

featuresTitle: What it does
features:
  - name: A list for each store
    text: Grocery, warehouse, and pharmacy to start. Add or delete any store.
  - name: Usual items
    text: >-
      Things you buy often sit in a tray on each list. Tap only the ones you need
      this week.
  - name: Pantry levels
    text: Full, okay, low, or out, with a warning before something runs out.
  - name: Filters
    text: >-
      Furnace, fridge, and car filters, with how often to replace each one and
      how many spares are left.
  - name: One household, two phones
    text: Share a short invite code, and both people see the same lists.
  - name: Access for AI assistants
    text: >-
      An assistant can read the lists, and change them if you allow it. It cannot
      invite or remove people.
shots:
  - src: ../../assets/work/stocked-list.webp
    alt: A grocery list with sample items such as bananas, rice noodles, and coffee beans.
    caption: One store’s list. A star marks a usual item.
  - src: ../../assets/work/stocked-filters.webp
    alt: The Filters tab, with a fridge water filter due in 4 days and no spare on the shelf.
    caption: Filters, with spares on hand.

autonomy:
  title: The first of my apps an agent could use
  paragraphs:
    - >-
      Stocked got an agent API in September 2026 — the first of my apps to have
      one, and the template the financial planner's API later followed. My agent
      adds and checks items on the shared Costco, Whole Foods, and Trader Joe's
      lists, and reads the pantry state, in conversation.
    - >-
      Pantry levels and upkeep cycles — furnace and fridge filters, with spares
      counted — keep themselves current without anyone logging them by hand.
---
