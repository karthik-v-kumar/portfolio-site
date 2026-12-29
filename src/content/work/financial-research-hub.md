---
# Facts from the private repo and its public demo, Dec 29, 2026. The demo runs
# under a neutral name: the old product name must not appear on this site
# (BUILD_BRIEF.md §6).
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

problem: >-
  Deciding whether a stock is worth buying after a fall means checking upcoming
  events, the company’s finances, the price chart, and what other investors are
  doing. That information sits on different sites.
howItWorks:
  - >-
    A data pipeline fetches prices, company financials, economic releases, and
    news, then computes every score and valuation. The site shows the results.
  - >-
    Fair value is never a single number. Several valuation methods each give a
    price range, and the app blends them into a base case with a high and a low
    case. It shows how much each method counts and which one leans high or low.
  - >-
    When a number is old, missing, or doesn’t look right, the page says so next
    to the number.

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
  - src: ../../assets/work/research-hub-profit-loss.webp
    phone: ../../assets/work/research-hub-profit-loss-phone.webp
    alt: >-
      Profit and loss table for an options trade, by stock price and date, green
      where it gains and red where it loses.
    caption: Profit or loss for every price and date. Option prices are modeled in the demo.
---
