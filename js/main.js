// main.js
// Fetches stock data once and renders the full dashboard.

async function loadDashboard() {
  var btn     = document.getElementById('refresh-btn');
  var updated = document.getElementById('last-updated');

  btn.disabled    = true;
  btn.textContent = 'Refreshing...';
  updated.textContent = 'Fetching live data...';

  try {
    var stocks = await fetchStocks();

    // Top 4 as cards
    var cards = stocks.slice(0, 4).map(function(s) {
      return { name: s.name, sym: s.sym, price: s.price, prev: s.prev, high: s.high, low: s.low };
    });

    renderIndices(cards);
    renderStockTable('gainers-container', stocks, true);
    renderStockTable('losers-container',  stocks, false);
    renderMarketBadge(isMarketOpen());
    renderTimestamp();

  } catch (err) {
    console.error('Dashboard error:', err);
    document.getElementById('index-grid').innerHTML =
      '<p style="color:#b00020;padding:10px">Could not load data. Please try again.</p>';
    updated.textContent = 'Failed to load data.';
  }

  btn.disabled    = false;
  btn.textContent = 'Refresh';
}

setInterval(loadDashboard, 5 * 60 * 1000);
loadDashboard();
