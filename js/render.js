// render.js
// This file handles all DOM rendering.
// It takes data and builds HTML elements on the page.
// No data fetching or business logic here.

// Format number in Indian style: 24,315.45
function formatNumber(n) {
  if (n === null || n === undefined) return '-';
  return n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

// Calculate percentage change between price and previous close
function calcPct(price, prev) {
  return ((price - prev) / prev * 100).toFixed(2);
}

// Return up or down arrow based on change value
function getArrow(change) {
  return change >= 0 ? '▲' : '▼';
}

// Return CSS class for green/red color
function getColorClass(change) {
  return change >= 0 ? 'up' : 'down';
}

// Build the change string shown on cards and tables
function buildChangeText(price, prev) {
  var change    = parseFloat((price - prev).toFixed(2));
  var changePct = calcPct(price, prev);
  var sign      = change >= 0 ? '+' : '';
  return getArrow(change) + ' ' + formatNumber(Math.abs(change)) +
         ' (' + sign + changePct + '%)';
}

// Render the 4 index cards in the top grid
function renderIndices(indices) {
  var grid = document.getElementById('index-grid');
  grid.innerHTML = '';

  indices.forEach(function(idx) {
    var change = idx.price - idx.prev;

    var card = document.createElement('div');
    card.className = 'index-card';
    card.innerHTML =
      '<div class="index-name">' + idx.name + '</div>' +
      '<div class="index-price">' + formatNumber(idx.price) + '</div>' +
      '<div class="index-change ' + getColorClass(change) + '">' +
        buildChangeText(idx.price, idx.prev) +
      '</div>' +
      '<div class="index-meta">' +
        'H: ' + formatNumber(idx.high) + ' &nbsp;|&nbsp; L: ' + formatNumber(idx.low) +
      '</div>';

    grid.appendChild(card);
  });
}

// Render a stock table (used for both Gainers and Losers)
// isGainers = true  → sort by highest % change (Top Gainers)
// isGainers = false → sort by lowest  % change (Top Losers)
function renderStockTable(containerId, stocks, isGainers) {
  var sorted = stocks.slice().sort(function(a, b) {
    var pctA = (a.price - a.prev) / a.prev;
    var pctB = (b.price - b.prev) / b.prev;
    return isGainers ? pctB - pctA : pctA - pctB;
  }).slice(0, 5);

  var html =
    '<table class="stock-table">' +
    '<thead><tr>' +
    '<th>Company</th>' +
    '<th>Symbol</th>' +
    '<th>Price (Rs.)</th>' +
    '<th>Change</th>' +
    '<th>Volume</th>' +
    '</tr></thead>' +
    '<tbody>';

  sorted.forEach(function(s) {
    var change = s.price - s.prev;
    var vol    = (s.vol / 1000).toFixed(0) + 'K';

    html +=
      '<tr>' +
      '<td>' + s.name + '</td>' +
      '<td class="sym">' + s.sym + '</td>' +
      '<td>' + formatNumber(s.price) + '</td>' +
      '<td class="' + getColorClass(change) + '">' +
        buildChangeText(s.price, s.prev) +
      '</td>' +
      '<td>' + vol + '</td>' +
      '</tr>';
  });

  html += '</tbody></table>';
  document.getElementById(containerId).innerHTML = html;
}

// Update the market open/closed badge
function renderMarketBadge(isOpen) {
  var badge = document.getElementById('market-badge');
  badge.textContent = isOpen ? 'Market Open' : 'Market Closed';
  badge.className   = 'market-badge ' + (isOpen ? 'market-open' : 'market-closed');
}

// Update the last updated timestamp
function renderTimestamp() {
  var now = new Date();
  document.getElementById('last-updated').textContent =
    'Last updated: ' + now.toLocaleTimeString('en-IN');
}
