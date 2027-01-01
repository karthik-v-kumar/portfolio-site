---
# Copy from Karthik's case-study brief (Nov 10, 2026), as written. Vendor names
# and the employer name are left off this page. Karthik corrected the reach to
# 15+ brands on Dec 29, 2026 (the brief said 17 product teams).
order: 2
title: AI Medical Insights Platform
summary: >-
  An AI platform that turns 8 separate data sources, from clinical trials and
  publications to field medical notes, into insights medical teams can act on,
  used across 15+ brands.
role: Product Manager. I owned it from proof of concept through scale and the handoff to the business.
timeframe: 2024–2026
meta: Led at work, 2024–2026

metrics:
  - value: 477+
    label: active users
    note: across 15+ brands
  - value: 5x
    label: questions asked per month
    note: from 400 to more than 2,000
  - value: +75%
    label: monthly active users
    note: first half to second half of 2025
  - value: '8.4'
    label: hours saved per user per month
    note: about one working day

why:
  - >-
    Medical teams decide where to focus based on what physicians tell them, what
    trials and publications show, what’s changing in regulation and what’s
    emerging at medical congresses. That information sat in separate places, so
    pulling it together took hours of manual work every month. By the time it
    was compiled, the insight was already behind what was happening in the field.
  - >-
    The real cost was capacity, more than speed. Every hour spent compiling data
    was an hour field medical teams weren’t spending with physicians. It also
    delayed medical directors in adjusting strategy.

builtIntro: >-
  One AI platform that brings together 8 data sources. They include regulatory
  information, clinical trial intelligence, publications (PubMed), congress
  data, advisory board reports, and field medical notes from the CRM where
  Medical Science Liaisons log their physician interactions.
built:
  - name: Conversational assistant
    text: >-
      Users ask questions in plain language and get answers grounded in the
      source data, using retrieval-augmented generation (RAG).
  - name: Product insight summaries
    text: What’s being heard about each product, in one view.
  - name: Trend comparisons
    text: >-
      How themes shift from period to period, such as one quarter against the
      same quarter last year.
  - name: Recurring insight digests
    text: Key themes delivered on a schedule, so users don’t have to ask.
  - name: Agentic workflows and a metadata layer
    text: >-
      Content is tagged by product and context, so answers stay precise as the
      data grows. Agentic workflows run on top of that governed layer — agents
      working over checked, tagged data, in a regulated setting.
  - name: Contextual filtering
    text: >-
      Users asked for a separate dashboard for each brand. What they needed was
      faster access to relevant insights, so I built one platform with
      filtering instead of a tool per brand.

flow:
  alt: >-
    Flow diagram: 8 data sources feed a tagged data layer, which feeds an AI
    assistant using RAG, which produces answers, product summaries, trend
    comparisons and digests for field medical teams, medical directors and
    leadership.
  caption: How information moves through the platform, from sources to users.
  steps:
    - label: 8 data sources
      items: [Regulatory, Clinical trials, Publications, Congresses, Advisory boards, Field medical notes, and more]
    - label: Tagged data layer
      items: [Tagged by product and context]
    - label: AI assistant
      items: [Retrieval-augmented generation (RAG)]
    - label: Outputs
      items: [Answers, Product summaries, Trend comparisons, Digests]
    - label: Users
      items: [Field medical teams, Medical directors, Leadership]

helps:
  - name: Field medical teams (Medical Science Liaisons)
    text: Less time compiling, more time with healthcare providers.
  - name: Medical directors
    text: Spot shifts sooner and change strategy faster.
  - name: Medical and product leadership
    text: Compare trends across periods to see what’s changing and why.
  - name: The organization
    text: One shared platform for every product team instead of separate tools for each brand.

drove:
  - name: Turned around weak early adoption.
    text: >-
      Usage was low after the proof of concept. I raised it with leadership and ran a 2–3 week
      discovery sprint with medical directors, field medical teams and their
      leads, mapping how each role actually works.
  - name: Found the real gap.
    text: >-
      The pain points users described weren’t on the backlog. The team had been
      shipping features, but users needed faster decisions.
  - name: Reset the OKRs.
    text: >-
      I set one north-star objective (faster, more confident medical decisions)
      with key results for each user group. Every backlog item had to map to a
      key result, or it was deprioritized.
  - name: Changed the rollout.
    text: >-
      I presented the platform to senior medical leadership across product
      teams. That led to training requests and more teams onboarding.
  - name: Scaled onboarding.
    text: >-
      I redesigned and standardized onboarding. Cycle time fell by about 50% and
      throughput doubled.

resultsTitle: Other results
resultsCols: [Measure, Result]
results:
  - [Users who say their decisions are faster or more confident, 68%]
  - [Time to onboard a new product team, About 50% shorter]
  - [Product teams onboarded in the same period, '2x, second half vs. first half of 2025']

card:
  claim: >-
    I took an AI platform from proof of concept to 477+ active users across
    15+ brands. Medical teams ask questions in plain language and get answers
    drawn from 8 data sources. A physician conversation, a trial readout, and
    a congress abstract only become an insight when they are in the same room —
    that is why it is one platform, not one tool per brand.
  compare:
    title: Questions asked per month grew 5x
    rows:
      - { label: Before, value: '400', size: 400 }
      - { label: After, value: '2,000+', size: 2000 }
  facts:
    - { value: 8.4 hours, label: saved per user per month }
    - { value: 68%, label: of users say their decisions are faster or more confident }
    - { value: '23', label: Net Promoter Score }
    - { value: About 50%, label: less time to onboard a product team }
seo:
  title: AI Medical Insights Platform | Karthik Kumar
  description: >-
    How I scaled an AI platform that unifies 8 data sources for medical teams:
    477+ active users, 5x engagement, 8.4 hours saved per user each month.
---
