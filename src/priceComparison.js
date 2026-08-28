const DATASET_RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070";
const BASE_URL = `https://api.data.gov.in/resource/${DATASET_RESOURCE_ID}`;

export function parseMarketInput(input) {
  return input
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toComparableDate(value) {
  if (!value) {
    return null;
  }

  const trimmed = String(value).trim();
  const ddmmyyyy = /^(\d{2})[/-](\d{2})[/-](\d{4})$/;
  const yyyymmdd = /^(\d{4})-(\d{2})-(\d{2})$/;

  let year;
  let month;
  let day;

  if (ddmmyyyy.test(trimmed)) {
    const [, d, m, y] = trimmed.match(ddmmyyyy);
    day = Number(d);
    month = Number(m);
    year = Number(y);
  } else if (yyyymmdd.test(trimmed)) {
    const [, y, m, d] = trimmed.match(yyyymmdd);
    day = Number(d);
    month = Number(m);
    year = Number(y);
  } else {
    return null;
  }

  return `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day
    .toString()
    .padStart(2, "0")}`;
}

function todayComparable(today = new Date()) {
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  return `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day
    .toString()
    .padStart(2, "0")}`;
}

export function isTodayArrival(arrivalDate, today = new Date()) {
  return toComparableDate(arrivalDate) === todayComparable(today);
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

export function prepareComparisonRows(records, selectedMarkets, today = new Date()) {
  const markets = new Set(selectedMarkets.map(normalizeText));

  return records
    .filter((record) => isTodayArrival(record.arrival_date, today))
    .filter((record) => markets.has(normalizeText(record.market)))
    .map((record) => ({
      mandi: record.market,
      district: record.district,
      state: record.state,
      minPrice: toNumber(record.min_price),
      maxPrice: toNumber(record.max_price),
      modalPrice: toNumber(record.modal_price),
      arrivalDate: record.arrival_date,
    }))
    .sort((a, b) => b.modalPrice - a.modalPrice);
}

export function buildAgriPriceUrl({ crop, state, apiKey, limit = 500 }) {
  const url = new URL(BASE_URL);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("filters[commodity]", crop);

  if (state) {
    url.searchParams.set("filters[state]", state);
  }

  if (apiKey) {
    url.searchParams.set("api-key", apiKey);
  }

  return url.toString();
}

export async function fetchAgriPriceRecords({ crop, state, apiKey, fetchImpl = fetch }) {
  const response = await fetchImpl(buildAgriPriceUrl({ crop, state, apiKey }));

  if (!response.ok) {
    throw new Error(`Failed to fetch mandi prices (${response.status})`);
  }

  const payload = await response.json();
  return Array.isArray(payload.records) ? payload.records : [];
}

export async function getTodayPriceComparison({ crop, markets, state, apiKey, fetchImpl = fetch }) {
  if (!crop) {
    throw new Error("Please select a crop.");
  }

  if (!Array.isArray(markets) || markets.length === 0) {
    throw new Error("Please provide at least one nearby mandi.");
  }

  const records = await fetchAgriPriceRecords({ crop, state, apiKey, fetchImpl });
  return prepareComparisonRows(records, markets);
}
