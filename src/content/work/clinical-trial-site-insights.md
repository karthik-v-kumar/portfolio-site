---
# Employer work (BUILD_BRIEF.md §6): no screenshots, no code, no employer name.
# Facts from Karthik's Career background page and his message of Nov 10, 2026.
order: 3
group: health
size: half
title: Clinical Trial Site Insights
meta: Led at work, 2026

claim: >-
  I owned a clinical trial AI product from idea to scale. It analyzed millions
  of clinical notes to show how trial sites were performing and speed up
  recruitment decisions.
points:
  title: What a study team could see
  items:
    - Trends in enrollment and retention, from the whole program down to one site
    - New challenges, as they appeared
    - Issues that kept coming back
    - Next steps, based on what worked at other sites
    - Answers to their own questions, with sources cited

why:
  title: Why it exists
  paragraphs:
    - >-
      A trial site in trouble looks fine in the enrollment numbers until it's
      too late. The early warnings live in the notes — a coordinator drowning,
      a recurring protocol confusion, a pattern in why patients fail screening —
      and by the time they surface in metrics, the study has lost months.
    - >-
      The product existed so study teams could see a site struggling while
      there was still time to help it, and so a fix that worked at one site
      could be carried to the next instead of rediscovered.

problem: >-
  Study teams need to know which sites are running into trouble and why. That
  information sat in Veeva, spread across millions of clinical notes, and no
  team could read them all.
howItWorks:
  - >-
    The dashboard opened with a row of key figures, such as open challenges, new
    challenges this month, and recurring issues. Below it were trends in
    enrollment and retention for the whole program, a study, a country, or one
    site, so a team could see where a problem was starting.
  - >-
    The platform flagged new challenges and tracked the ones that kept coming
    back. For each, it recommended next steps based on what had worked at other
    sites with a similar issue.
  - >-
    A chat panel beside the dashboard answered follow-up questions, and every
    answer cited its sources. Users could send a report from the app to Outlook
    to share with the study team.
  - >-
    I owned it from the first idea to scale: discovery with the study teams who
    would use it, proof-of-concept gates before any wider rollout, and the
    rollout itself.
note: I’m glad to walk through the product decisions in a conversation.

flow:
  alt: >-
    Flow diagram: millions of clinical notes feed an AI synthesis, which flags
    new and recurring site challenges; the signals reach a dashboard of key
    figures and trends and a chat panel that answers with sources cited; the
    study team acts on what it shows.
  caption: How a note in a site file becomes a signal a study team can act on.
  steps:
    - label: Clinical notes
      items: [Millions of notes, across every site]
    - label: Synthesis
      items: [Runs over the notes continuously]
      agent:
        name: AI synthesis
        text: Flags new challenges as they appear, tracks the recurring ones, and recommends next steps from what worked at other sites.
    - label: Site signals
      items: [Key figures, enrollment and retention trends, challenges by program, study, country, or site]
    - label: Answers
      items: [Follow-up questions, beside the dashboard]
      agent:
        name: Chat panel
        text: Answers with sources cited, so every answer can be traced back to the notes it came from.
    - label: Study team
      items: [Acts while there is still time to help the site, and sends reports on]

featuresTitle: Who it helps
features:
  - name: Study teams
    text: >-
      Which sites are struggling and why, while there is still time to help —
      and what to try next, from what worked at other sites.
  - name: Site managers
    text: >-
      Their site's trends against the program's, and the challenges flagged in
      their own notes, in one view.
  - name: Program leadership
    text: >-
      One view across studies, countries, and sites, with reports they can send
      to the wider team.

autonomy:
  title: It ran continuously
  paragraphs:
    - >-
      The synthesis ran over millions of clinical notes continuously, so nobody
      had to pull a report to find out what was happening at the sites. New
      challenges were flagged as they appeared, recurring ones were tracked over
      time, and next steps were recommended from what had worked at other sites.
    - >-
      And when a team asked a follow-up, the chat panel answered with its
      sources cited — an agent interface with a citation rule, the same
      source-check discipline as in my own tools, at work scale.

sketch:
  alt: >-
    Sketch of the layout: a selector for global, study, country, or site view; a
    dashboard with a row of key figures, enrollment and retention trends, new
    challenges, recurring issues, and recommended next steps; a chat panel with
    citations beside it; and a button to send a report to Outlook.
  caption: A redrawn sketch of the layout. It is not a screenshot and shows no real data.
---
