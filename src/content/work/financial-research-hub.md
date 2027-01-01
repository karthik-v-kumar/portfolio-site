---
# Facts from the private repo and its public demo, Dec 29, 2026, and the build
# records through Dec 31, 2026. The demo runs under a neutral name: the old
# product name must not appear on this site (BUILD_BRIEF.md §6).
order: 5
group: own
size: split
title: Financial Research Hub
meta: Live demo

claim: >-
  A stock research site built around a personal watchlist. For each stock it
  shows what the company may be worth, a score for how good a buying opportunity
  it looks, and what is coming up.
links:
  - label: Open the demo
    href: https://financial-research-hub-publicdemo.vercel.app

image:
  src: ../../assets/work/research-hub-board.webp
  phone: ../../assets/work/research-hub-board-phone.webp
  alt: >-
    Research hub dashboard: a watchlist with price trends, distance from the
    high, and setup scores, beside upcoming events and market headlines.
  caption: The watchlist, in the public demo. Market data from Dec 29, 2026.

cardImage:
  src: ../../assets/work/research-hub-valuation.webp
  phone: ../../assets/work/research-hub-valuation-phone.webp
  alt: >-
    Valuation panel for one stock: five methods drawn as price ranges against
    today’s price of $286.10, blended into a fair value of $220 to $363.
  caption: What one stock may be worth, by five methods. The dashed line is its price on Dec 29, 2026.

why:
  title: Why it exists
  paragraphs:
    - >-
      I do my own research, and I stopped trusting two things: tools that hand
      you a number with no way to see where it came from, and my own memory of
      why I liked a stock three weeks earlier. If I can't trace a score back
      to its inputs, I don't use it.
    - >-
      So the discipline lives here instead of in my head. What a stock may be
      worth, by several methods at once. Whether the setup is timely. And what
      is about to happen to it. Every figure can be traced to the inputs it came
      from.

problem: >-
  Deciding whether a stock is worth buying after a fall means checking upcoming
  events, the company’s finances, the price chart, and what other investors are
  doing. That information sits on different sites.
howItWorks:
  - >-
    A data pipeline fetches prices, company financials, economic releases, and
    news, then computes every score and valuation. The site shows the results.
    The site's own timer starts the full update early each morning, and a
    backup run steps in if nothing has landed for 12 hours.
  - >-
    Fair value is never a single number. Several valuation methods each give a
    price range, and the app blends them into a base case with a high and a low
    case. It shows how much each method counts and which one leans high or low.
  - >-
    Short-term trade signals run as their own layer, on purpose. They are held
    for days to weeks, and they never feed the setup score or the fair value —
    a signal about timing shouldn't quietly change what a stock is worth.
  - >-
    When a number is old, missing, or doesn’t look right, the page says so next
    to the number.

detail:
  title: What broke, and what it taught the build
  lede: >-
    Four failures from building this, and the rule each one left behind.
  table:
    columns: ["Failure", "What happened", "The rule it left"]
    rows:
      - ["A run that wipes its own outputs is a failure", "An audit found that full runs had been silently zeroing the setup scores for days. A data source timed out, and the pipeline reported success anyway.", "The pipeline now has to prove its outputs survived a run before the run counts as done."]
      - ["Fair value was quietly wrong", "The “trailing twelve months” cash flow behind most valuations turned out to be 15 to 21 months of year-to-date figures stitched together.", "Fixed at the source, in the data layer, not patched over in the display."]
      - ["New work that never reached the page", "New valuation methods shipped and ran fine, and never appeared on the site, because the layer that writes the data only accepts an explicit list of keys.", "The list is now part of the change: add an output, update the list in the same pass."]
      - ["A stock split broke a share count", "One split flowed through as a wrong share count and distorted a valuation.", "Caught in review and fixed in the data layer, where the count is computed."]
  note: >-
    The watchlist also shows a two-year test of the setup score itself. The top
    score range barely beat the bottom range, so the site tells visitors to use
    the score as a checklist, not a ranking.
  shot:
    src: ../../assets/work/research-hub-backtest.webp
    phone: ../../assets/work/research-hub-backtest-phone.webp
    alt: >-
      The setup score’s two-year test: average gains 20 and 60 trading days
      later for three score ranges. The top range gained 4.3% after 20 days
      against 3.7% for the bottom range, on 135 cases, with a note that the gap
      is too small to rank stocks by. Computed Dec 31, 2026.
    caption: The two-year test of the setup score, shown on the watchlist itself.

featuresTitle: What it covers
features:
  - name: Watchlist
    text: >-
      Every stock you follow in one table, with its trend, distance from the
      high, setup score, and sentiment. Sort, filter, or group by sector.
  - name: Setup score
    text: >-
      A 0 to 100 score, broken down rule by rule, with a two-year test of how
      the score has done.
  - name: Fair value
    text: >-
      Each valuation method as a price range against today’s price, to help
      judge the right time to buy.
  - name: Sentiment
    text: >-
      Short interest, insider trades, options activity, and news, combined into
      a three-stage read of whether the selling is ending.
  - name: Calendar and economy
    text: >-
      Earnings, economic releases, and Federal Reserve data, each with a note on
      why it matters.
  - name: Options
    text: >-
      A strategy builder that shows cost, maximum profit and loss, and breakeven
      before a trade is placed, and a tracker for trades already open.
  - name: Glossary
    text: Every term has a plain-language definition, one tap away.
  - name: Access for AI assistants
    text: >-
      With a personal key, an AI assistant can read the watchlist, scores, and
      valuations, and add or remove stocks.
shots:
  - src: ../../assets/work/research-hub-valuation.webp
    phone: ../../assets/work/research-hub-valuation-phone.webp
    alt: >-
      Valuation panel for one stock: five methods drawn as price ranges against
      today’s price of $286.10, blended into a fair value of $220 to $363.
    caption: Fair value, as ranges against today’s price.
  - src: ../../assets/work/research-hub-ticker.webp
    phone: ../../assets/work/research-hub-ticker-phone.webp
    alt: >-
      One stock’s page for NVIDIA: fair value of $88, from $71 bear to $106 bull,
      against a price of $136.67; a six-month chart with moving averages and
      RSI; the setup read — 43% below the 52-week high, basing, weak momentum —
      and recent headlines. Data as of Dec 31, 2026.
    caption: One stock’s page — value, chart, setup, and news in one place. Dec 31, 2026.
  - src: ../../assets/work/research-hub-calendar.webp
    phone: ../../assets/work/research-hub-calendar-phone.webp
    alt: >-
      The catalyst calendar for January 2027: earnings for companies on the
      watchlist and economic releases — CPI, PPI, a Federal Reserve decision,
      jobs reports — on one month grid. Data as of Dec 31, 2026.
    caption: Earnings and economic releases for the weeks ahead. January 2027.
  - src: ../../assets/work/research-hub-profit-loss.webp
    phone: ../../assets/work/research-hub-profit-loss-phone.webp
    alt: >-
      Profit and loss table for an options trade, by stock price and date, green
      where it gains and red where it loses.
    caption: Profit or loss for every price and date. Option prices are modeled in the demo.

stats:
  - value: "135"
    label: cases in the setup score's two-year test
  - value: 4.3%
    label: average gain after 20 days, top score range
  - value: 3.7%
    label: average gain after 20 days, bottom score range
autonomy:
  title: It runs itself, and my agents read it
  paragraphs:
    - >-
      The pipeline refreshes on its own schedule, early every morning, with a
      backup that steps in if an update doesn't land. Nobody has to remember to
      run it, and a missed run doesn't stay missed.
    - >-
      My AI agents read the same per-ticker data through the app's backend —
      scores, valuations, catalysts — and brief me from it. The data they brief
      me from in the morning is the data the pipeline computed overnight.
    - >-
      The demo linked above is a frozen snapshot with sample data. The live
      version updates every morning without me touching it.
---
