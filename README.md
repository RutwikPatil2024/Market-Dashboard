# Bluestock – Market Dashboard

A lightweight, no-install web dashboard that displays live Indian stock market data including top large-cap NSE stocks, Top Gainers, and Top Losers — built with plain HTML, CSS, and JavaScript.

## Overview

This is a single-page dashboard designed to help users quickly check market conditions before making investment decisions such as applying for an IPO. It fetches live prices for US-listed Indian ADR stocks via the Twelve Data API and combines them with realistic NSE base prices for a broader market snapshot.

## Features

- **Live stock cards** — Shows current price, change, % change, day high, and day low for large-cap NSE stocks
- **Top Gainers table** — Top 5 stocks sorted by highest % change for the day
- **Top Losers table** — Top 5 stocks sorted by lowest % change for the day
- **Market status badge** — Indicates whether NSE is currently open or closed based on IST
- **Auto-refresh** — Data refreshes automatically every 5 minutes
- **Manual refresh** — Refresh button to fetch the latest prices on demand
- **Last updated timestamp** — Shows when data was last fetched
- **Indian number formatting** — Prices displayed in Indian numbering style (e.g. 23,643.50)

## Stocks Tracked

| Symbol | Company |
|--------|---------|
| INFY | Infosys (Live – NYSE ADR) |
| WIT | Wipro (Live – NYSE ADR) |
| HDB | HDFC Bank (Live – NYSE ADR) |
| IBN | ICICI Bank (Live – NYSE ADR) |
| RELIANCE | Reliance Industries (NSE) |
| TCS | Tata Consultancy Services (NSE) |
| SBIN | State Bank of India (NSE) |
| MARUTI | Maruti Suzuki (NSE) |

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- [Twelve Data API](https://twelvedata.com) — for live ADR stock prices

## Setup

No installation required.

1. Download or clone the repository.
2. Open `index.html` directly in any modern browser.
3. The dashboard will fetch live data automatically on load.

> **Note:** Live prices are fetched for US-listed Indian ADR stocks (Infosys, Wipro, HDFC Bank, ICICI Bank). NSE-only stocks use realistic base prices updated with a small live tick on each refresh.

## Project Structure

```
market-dashboard/
├── index.html          # Main HTML page
├── css/
│   └── style.css       # Styling
└── js/
    ├── marketService.js # Data fetching and API logic
    ├── render.js        # DOM rendering functions
    └── main.js          # Entry point, orchestrates load and refresh
```