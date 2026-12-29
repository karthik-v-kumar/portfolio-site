---
# Facts from the public repo's README (karthik-v-kumar/financial-planner), version
# 1fa0e48. Screenshots are of the public demo, fictional data only.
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
  caption: The dashboard, in the public demo. All figures are fictional.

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
    The app is one HTML file. The demo saves only to the visitor’s browser. In
    the private copy I use every day, an AI agent can answer questions about my
    plan and make limited edits, which are confirmed, logged, and reversible.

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
  - src: ../../assets/work/financial-planning-cash-flow.webp
    phone: ../../assets/work/financial-planning-cash-flow-phone.webp
    alt: >-
      Flow diagram with fictional data: monthly gross pay of $23,167 splitting
      into take-home pay, 401k, and taxes, then into the parts of the budget.
    caption: Where gross pay goes, from the paycheck to each part of the budget.
  - src: ../../assets/work/financial-planning-tax.webp
    phone: ../../assets/work/financial-planning-tax-phone.webp
    alt: >-
      Tax planning tab with fictional data: projected federal and California
      refunds, and a slider showing the tax effect of selling an investment.
    caption: The tax tab, with a slider for pricing a sale before you make it.
---
