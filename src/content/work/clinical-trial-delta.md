---
# Facts from Karthik's portfolio brief of Dec 28, 2026, and the public repo.
# Counts change every day: give a date with any exact figure.
order: 1
group: health
size: lead
title: Clinical Trial Delta
meta: Live, with public code

claim: >-
  Version history for the clinical trial registry. Every day it compares more
  than 6,000 obesity, diabetes, and cholesterol trials with the day before and
  lists what changed, with AI summaries checked against the official record.
links:
  - label: Open the live site
    href: https://clinical-trial-delta-delta.vercel.app
  - label: View the code
    href: https://github.com/karthik-v-kumar/clinical-trial-delta

image:
  src: ../../assets/work/clinical-trial-delta-home.webp
  phone: ../../assets/work/clinical-trial-delta-home-phone.webp
  alt: >-
    Clinical Trial Delta home page, titled Version history for the clinical
    trial registry. A chart from Nov 16 to Dec 28, 2026 draws every change to a
    trial as one mark, colored by condition.
  caption: Each mark is one change to one trial. Data from Dec 28, 2026.

why:
  title: Why a change matters
  paragraphs:
    - >-
      ClinicalTrials.gov keeps the earlier versions of every trial record, on
      each study's Record History tab, but it does not highlight what changed
      between versions. To find a change, you open a study and compare the
      versions yourself. Sponsors edit the registry quietly, and each kind of
      edit means something, so this site makes the comparison every day across
      more than 6,000 trials and lists what changed.
  table:
    columns: ["Change", "What it usually means"]
    rows:
      - ["Enrollment target cut (e.g., 1,200 → 400)", "Recruitment is behind plan, the design is being reworked, or the program is being scaled back — often months before the sponsor says anything publicly"]
      - ["Primary endpoint changed mid-trial", "One of the most scrutinized edits in drug development; it can mean the original endpoint was not trending well"]
      - ["Completion date pushed out", "The readout moves, and with it every plan built around that date"]
      - ["Trial suspended or terminated", "Patients already enrolled are directly affected, and it can point to a safety problem"]
      - ["Eligibility widened or narrowed", "Patients who did not qualify before now do, or the reverse"]
      - ["Sites added or removed", "Access moves closer to a patient, or farther away"]
      - ["Results posted", "Legally required for many trials, and often on the registry before any journal publication"]
  list:
    title: Who this is useful for
    items:
      - name: Patients
        text: >-
          a site opened near them, eligibility changed in their favor, or a
          trial they were counting on was suspended.
      - name: Caregivers
        text: >-
          following a family member's trial without re-reading the full registry
          record every week.
      - name: Clinicians and investigators
        text: >-
          referring patients into trials whose criteria just changed, and
          comparing a trial's design against competing trials.
      - name: Investors
        text: >-
          timelines and readout dates that update from the registry itself, plus
          early signs of trouble, like an endpoint change or an enrollment cut,
          before a company addresses them on an earnings call.

problem: >-
  ClinicalTrials.gov keeps earlier versions of each record on the study's
  Record History tab, but it does not highlight what changed between them. To
  spot a change across a whole condition, you would have to open every study
  and compare its versions yourself. A smaller enrollment target, a later
  finish date, or a new primary endpoint is easy to miss.
howItWorks:
  - >-
    One job runs every day. It copies the registry records for three areas,
    GLP-1 and obesity, type 2 diabetes, and cholesterol, and compares each
    record with the previous day’s copy. Every difference becomes a dated entry.
    Tracking started on Nov 9, 2026, and by Dec 28 it had recorded 886 changes.
  - >-
    Each day’s data is saved in the public code repository, so anyone can check
    a change the site reports.
  - >-
    The website itself never calls an AI model. A trial search runs inside the
    visitor’s browser, so their location and age are never sent or stored.

detail:
  title: How the AI is checked
  lede: >-
    AI writes the trial summaries. Code decides which ones are published —
    agents propose, and the rules dispose.
  items:
    - name: Facts are checked in code
      text: >-
        The AI returns the phase, sponsor, enrollment, and status as separate
        fields, and code compares all four with the registry record. A summary
        that fails is sent back once. If it fails again, it isn’t published.
    - name: 30 hand-written test cases
      text: >-
        13 summaries, 9 eligibility checklists, and 8 questions the record can’t
        answer, where the AI has to say so and invent nothing.
    - name: A second AI model gives an opinion
      text: >-
        It scores the test answers for accuracy and clarity; its scores are
        advisory and never decide what gets published.
  note: >-
    On Dec 28, 2026, all 4,185 published summaries passed the checks, and so did
    30 of 30 test cases.
  shot:
    src: ../../assets/work/clinical-trial-delta-ai-checks.webp
    phone: ../../assets/work/clinical-trial-delta-ai-checks-phone.webp
    alt: >-
      The AI checks page, titled 30 of 30 test cases pass, with 8 questions the
      AI must decline, 13 trial summaries, and 9 eligibility checklists.
    caption: The public AI checks page. Any case opens to show what the AI was given, what it wrote, and what was expected.

stats:
  - value: 6,000+
    label: trials compared every day
  - value: "886"
    label: changes recorded by Dec 28, 2026
  - value: "240"
    label: automated tests on the data pipeline
featuresTitle: What people can do with it
features:
  - name: Find a trial
    text: >-
      Patients and caregivers can search for trials near a city that are
      recruiting or not yet open, by age, sex, drug, or sponsor.
  - name: Follow a condition or a drug
    text: >-
      See every tracked trial for a condition, or for any of 27 drugs, with the change
      history and where it is recruiting.
  - name: Look up lab cut-offs
    text: >-
      A clinician view quotes limits such as HbA1c and BMI word for word from
      each trial’s criteria, beside its design and nearest institutions.
  - name: Read a trial in plain language
    text: >-
      Each trial has a page with an eligibility checklist and a link to the
      official record. Medical terms are explained on tap.
  - name: Prepare for an appointment
    text: >-
      Print a trial’s key facts, with questions to ask the study team and space
      for notes.
  - name: Keep up with changes
    text: >-
      Follow trials in your own browser, or subscribe to a feed of the latest
      changes.
shots:
  - src: ../../assets/work/clinical-trial-delta-find.webp
    phone: ../../assets/work/clinical-trial-delta-find-phone.webp
    alt: >-
      Find a trial near you, searching within 50 miles of San Diego: 31 trials
      recruiting and 11 not open yet, shown as dots inside a 50-mile circle.
    caption: Trial search, here for San Diego.
  - src: ../../assets/work/clinical-trial-delta-condition.webp
    phone: ../../assets/work/clinical-trial-delta-condition-phone.webp
    alt: >-
      The GLP-1 and obesity page. Each trial is one dot, grouped by phase: 260
      recruiting now, 109 not open yet, 769 closed or finished.
    caption: The GLP-1 and obesity page. Each dot is one trial.
  - src: ../../assets/work/clinical-trial-delta-trial.webp
    phone: ../../assets/work/clinical-trial-delta-trial-phone.webp
    alt: >-
      Who can join, on the page for one trial, a Phase 1 obesity study run by
      Eli Lilly: an age bar from 18 to 65 years, six requirements listed with
      checks, and eighteen rules that rule someone out.
    caption: One trial's page. Who can join, laid out as two checklists.
---
