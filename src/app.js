import { getTodayPriceComparison, parseMarketInput } from "./priceComparison.js";

const form = document.getElementById("comparison-form");
const statusEl = document.getElementById("status");
const summaryEl = document.getElementById("summary");
const resultsEl = document.getElementById("results");

function setStatus(message) {
  statusEl.textContent = message;
}

function renderRows(rows) {
  if (rows.length === 0) {
    summaryEl.innerHTML = "";
    resultsEl.innerHTML = "<p>No prices found for today in selected mandis.</p>";
    return;
  }

  const highest = rows[0];
  const lowest = rows[rows.length - 1];
  summaryEl.innerHTML = `<p><strong>Best modal price:</strong> ${highest.mandi} (₹${highest.modalPrice}) | <strong>Lowest modal price:</strong> ${lowest.mandi} (₹${lowest.modalPrice})</p>`;

  const rowsHtml = rows
    .map(
      (row) =>
        `<tr>
          <td>${row.mandi}</td>
          <td>${row.district}</td>
          <td>${row.state}</td>
          <td>₹${row.minPrice}</td>
          <td>₹${row.modalPrice}</td>
          <td>₹${row.maxPrice}</td>
          <td>${row.arrivalDate}</td>
        </tr>`
    )
    .join("");

  resultsEl.innerHTML = `<table>
    <thead>
      <tr>
        <th>Mandi</th>
        <th>District</th>
        <th>State</th>
        <th>Min Price</th>
        <th>Modal Price</th>
        <th>Max Price</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>`;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const crop = document.getElementById("crop").value;
  const state = document.getElementById("state").value.trim();
  const apiKey = document.getElementById("api-key").value.trim();
  const markets = parseMarketInput(document.getElementById("mandis").value);

  setStatus("Loading today's prices...");
  summaryEl.innerHTML = "";
  resultsEl.innerHTML = "";

  try {
    const rows = await getTodayPriceComparison({ crop, markets, state, apiKey });
    renderRows(rows);
    setStatus(`Loaded ${rows.length} matching mandi record(s).`);
  } catch (error) {
    setStatus(error.message);
    summaryEl.innerHTML = "";
    resultsEl.innerHTML = "";
  }
});
