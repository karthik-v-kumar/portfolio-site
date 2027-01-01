---
# Facts from the private repo (README, DESIGN.md, the flow score code and its
# tests) on Dec 29, 2026: 15,016 trades loaded, 398 tests passing. Screenshots
# show real public filings up to Dec 28, 2026, cropped to companies and funds so
# that no individual is named. The app has no public address, so there is no link.
order: 7
group: own
size: split
title: Insider Trades
meta: Private app, running on real public filings

claim: >-
  Company insiders, House members, and big funds all have to file their trades
  in public — one document at a time, in three different places, under names
  that don't always match. This reads all of it and shows where several filers
  move the same way: a pattern nobody catches reading filings one by one.

image:
  src: ../../assets/work/insider-trades-flow.webp
  phone: ../../assets/work/insider-trades-flow-phone.webp
  alt: >-
    A list headed “163 stocks have three or more people buying”. Each row shows
    dots on a shared timeline, the number of people, the dollars, a flow score,
    and any reason for doubt.
  caption: Each dot is one person who bought. Real filings from the 90 days to Dec 28, 2026.

cardImage:
  src: ../../assets/work/insider-trades-funds-list.webp
  phone: ../../assets/work/insider-trades-funds-list-phone.webp
  alt: >-
    Stocks that several big funds bought in the same quarter, starting with
    Intel, Micron, and SK hynix. Each row has one dot for each fund, the dollars,
    and the names of the buyers.
  caption: Each dot is one fund. Real filings for the quarter that ended Sep 30, 2026.

problem: >-
  Company insiders report their trades to the SEC, House members report theirs on
  a separate site, and big funds list what they own once a quarter. All of it is
  public, but it comes one document at a time, so it is hard to see when several
  people move the same way.
howItWorks:
  - >-
    A data pipeline reads all three sources and puts the trades in one place. The
    first full read covered 90 days: 15,016 trades, up to December 28, 2026.
  - >-
    A flow score sorts the stocks. Each person counts once per stock, however
    often they trade, and there is a limit on how much one person can add. A
    stock only ranks high when several people move the same way.
  - >-
    If there is a reason to doubt a row, the row says so. When ten people pay the
    same price on the same day, for example, that is one deal, so the score
    counts them as one person.

featuresTitle: What it does
features:
  - name: Flow
    text: >-
      Stocks with several people on the same side, strongest first. Filter by
      buying or selling, the last 7, 30, or 90 days, and who is trading.
  - name: People
    text: >-
      What 27 well-known people reported, anyone you star, and the biggest buyers
      and sellers.
  - name: Funds
    text: >-
      Stocks that several of 15 well-known funds bought or sold in the same
      quarter.
  - name: Stock pages
    text: >-
      Every trade in one stock, drawn by date and price, with the reasons for
      doubt written out in full.
  - name: Filings
    text: >-
      Every trade from the last 90 days, each with a link to the original
      government document.
  - name: Automated tests
    text: >-
      398 automated tests cover how filings are read, how corrected filings
      replace earlier ones, and how the score is worked out.
shots:
  - src: ../../assets/work/insider-trades-stock.webp
    phone: ../../assets/work/insider-trades-stock-phone.webp
    alt: >-
      The page for Upbound Group: ten people bought $2.2 million of the stock in 90
      days and nobody sold, with each trade drawn as a dot by date and price.
    caption: One stock, by date and price. Filings from the 90 days to Dec 28, 2026.
  - src: ../../assets/work/insider-trades-funds.webp
    phone: ../../assets/work/insider-trades-funds-phone.webp
    alt: >-
      The Funds page, headed “13 stocks were bought by three or more of 15 big
      funds”, with one dot for each fund and the names of the buyers.
    caption: Funds, with one dot for each fund. Filings for the quarter that ended Sep 30, 2026.

autonomy:
  title: Machines read everything; people see the pattern
  paragraphs:
    - >-
      The pipeline processes public filings as they are disclosed — insider
      transactions, congressional trades, quarterly fund positions — and
      resolves them to the same companies and people across the three sources.
      What reaches the screen is only the convergence: several independent
      filers moving the same way at the same time.
---
