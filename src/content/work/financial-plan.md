---
# Facts from the public repo's README (karthik-v-kumar/financial-planner), version
# 1fa0e48, and the build records through Dec 31, 2026. Screenshots are of the
# public demo, fictional data only.
order: 6
group: own
size: split
title: Financial Planning
meta: Live demo, with public code

claim: >-
  A household financial planning app for income, the budget, taxes, card
  benefits, and net worth. A figure entered once is used everywhere it matters.
links:
  - label: Open the demo
    href: https://financial-planner-publicdemo.vercel.app
  - label: View the code
    href: https://github.com/karthik-v-kumar/financial-planner

image:
  src: ../../assets/work/financial-planning-dashboard.webp
  phone: ../../assets/work/financial-planning-dashboard-phone.webp
  alt: >-
    Financial Planning dashboard with fictional data: net income, savings rate,
    a bar showing where every dollar goes, and a red panel saying seven card
    credits worth $635 close in two days.
  caption: The dashboard, in the public demo. All figures are fictional. Dec 31, 2026.

why:
  title: Why it exists
  paragraphs:
    - >-
      A household with two incomes, eleven cards, property decisions, and a tax
      return we file ourselves can't be run from five spreadsheets and a
      banking app. Every real question — what did the year actually cost, which
      credits expire this month, are we on pace — needed the same numbers, and
      the numbers were never in the same place.
    - >-
      So I built one model of the household's money that I work from every day,
      and that my AI agents work from too. It is the most-used software I own.

problem: >-
  Planning a household’s money means keeping pay, the budget, and taxes in step.
  When the same number is typed in more than one place, the copies drift apart.
howItWorks:
  - >-
    The tabs feed each other. Change a salary, and the tax tab, the dashboard,
    and the spending plan all move. If two tabs disagree about a figure, the
    dashboard says so.
  - >-
    The tax tab works out the full federal and California returns. To find what
    the next dollar costs in tax, it runs the whole return again with $1,000
    more income.
  - >-
    The app is one HTML file, and its answers are computed, not typed in. The
    demo saves only to the visitor’s browser. In the private copy I use every
    day, the same computed answers are served through an agent API — the story
    is below.

detail:
  title: How it grew up
  lede: >-
    It started as a dashboard. Five changes turned it into the app my agents
    and I both work in.
  items:
    - name: First, agents could look
      text: >-
        The pivotal change was the agent API (September 2026). It began with
        read-only keys and a panel inside the app listing which agents have
        access, what each one can do, and a way to revoke any of them. An agent
        could answer questions about the plan; it could change nothing.
    - name: Then, once trust was earned, agents could act
      text: >-
        Write actions followed (November 2026): an agent can update 401(k)
        rates, tax figures, and net-worth entries. Every change an agent makes
        is listed in the app, with an undo. Nothing an agent does is invisible
        or permanent.
    - name: The audit that became a rule for everything I build
      text: >-
        An audit (December 2026) found the app's computed answers — the tax
        figures above all — lived only in the screen. An agent could read the
        inputs but not the answer. The tax engine moved server-side, with a
        test that keeps the API's figures matching the screen's. It became my
        standing rule for everything I build: an app's data and its computed
        results both belong in its API, not only on its screens.
    - name: A paycheck is not one number
      text: >-
        The paystub model was rebuilt around rate segments after a single
        salary figure couldn't represent a raise that landed mid-year. In the
        same pass, taking a snapshot of the data before every deploy became
        standard practice.
    - name: Small print, taken seriously
      text: >-
        Credit windows in a year that hasn't started show nothing as missed —
        there is nothing to miss yet. A credit alert says a window closes
        today, tomorrow, or in a number of days, in the words a person would
        use. Both were fixes someone had to notice first.
  note: >-
    The panel below is where agents connect. It also shows who has a key, what
    each agent may do, and what they have done.
  shot:
    src: ../../assets/work/financial-planning-agent-api.webp
    phone: ../../assets/work/financial-planning-agent-api-phone.webp
    alt: >-
      The Agent API panel in the public demo. It reads: “Agents listed here can
      read your financial plan through a secure key. An agent can only make
      changes if you allow edits, and every change it makes is listed below with
      an undo.” Below it, a name field and a Generate key button.
    caption: The Agent API panel, in the public demo. Every agent change is listed in the app, with an undo. Dec 31, 2026.

featuresTitle: What it covers
features:
  - name: Dashboard
    text: >-
      Ranks everything that needs attention and puts the single most urgent item
      in red, with the amount at stake.
  - name: Cash flow
    text: >-
      Traces gross pay through taxes and deductions to each part of the budget.
      Tap a band to follow it.
  - name: Income
    text: >-
      Builds each paycheck line by line. A paystub is entered once, checked
      against the salary on file, and read by the rest of the app.
  - name: Spending
    text: >-
      Fixed costs first, then investing, savings, and what is left to spend,
      each measured against a target range.
  - name: Taxes
    text: >-
      A slider shows the tax cost of selling an investment before you sell it.
      Property tax bills, donations, and quarterly payments each have a place.
  - name: Card benefits
    text: >-
      Recurring credits by month, quarter, and half year, with what expires
      soonest at the top.
  - name: Net worth
    text: >-
      What the household owns and owes, with the date each balance was last
      checked.
  - name: Year by year
    text: >-
      Each year keeps its own record. Income, deductions, and tax sit side by
      side across years.
shots:
  - src: ../../assets/work/financial-planning-tax.webp
    phone: ../../assets/work/financial-planning-tax-phone.webp
    alt: >-
      Tax planning tab with fictional data: projected federal and California
      refunds, and a slider showing the tax effect of selling an investment.
    caption: The tax tab, with a slider for pricing a sale before you make it. Public demo, Dec 31, 2026.
  - src: ../../assets/work/financial-planning-cards.webp
    phone: ../../assets/work/financial-planning-cards-phone.webp
    alt: >-
      The card benefits view in the public demo: $615 in credits available in
      the current windows, none missed, and the credits closing soonest with
      the days left on each — a $20 streaming credit with 30 days left at the
      top. The two cards are fictional.
    caption: Card benefits — what is open now, and what closes soonest. Fictional cards. Dec 31, 2026.
  - src: ../../assets/work/financial-planning-networth.webp
    phone: ../../assets/work/financial-planning-networth-phone.webp
    alt: >-
      The net worth view in the public demo: a total of $630,000, up $16,400
      since the last entry, a chart rising from about $410,000 across 2025 and
      2026, and the accounts and assets the total is made of. All figures are
      fictional.
    caption: Net worth over time, and what it is made of. Fictional figures. Dec 31, 2026.
  - src: ../../assets/work/financial-planning-cash-flow.webp
    phone: ../../assets/work/financial-planning-cash-flow-phone.webp
    alt: >-
      Flow diagram with fictional data: monthly gross pay of $23,167 splitting
      into take-home pay, 401k, and taxes, then into the parts of the budget.
    caption: Where gross pay goes, from the paycheck to each part of the budget. Public demo, Dec 31, 2026.

autonomy:
  title: My agents work in this app
  paragraphs:
    - >-
      The computed answers — tax figures, credit windows, pacing — are produced
      by the app's own code, ready before anyone asks. They are not calculated
      on request, and they are the same numbers on the screen and through the
      API.
    - >-
      This is where my agents do real work: card credits get marked used,
      spending gets categorized, and figures I mention in conversation get
      checked against the plan — through the API, under keys I issued, with
      every change listed where I can see it and undo it.
    - >-
      My agent and I keep the same plan: it reads what I read, and I can see
      and undo everything it changes.
---
