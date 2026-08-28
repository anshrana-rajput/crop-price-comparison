import test from "node:test";
import assert from "node:assert/strict";
import { isTodayArrival, parseMarketInput, prepareComparisonRows } from "../src/priceComparison.js";

test("parseMarketInput splits and trims mandi names", () => {
  assert.deepEqual(parseMarketInput(" Azadpur, Lasalgaon , , Kota "), ["Azadpur", "Lasalgaon", "Kota"]);
});

test("isTodayArrival supports dd/mm/yyyy format", () => {
  const fakeToday = new Date("2026-08-28T10:00:00Z");
  assert.equal(isTodayArrival("28/08/2026", fakeToday), true);
  assert.equal(isTodayArrival("27/08/2026", fakeToday), false);
});

test("prepareComparisonRows keeps only selected mandis for today and sorts by modal price", () => {
  const fakeToday = new Date("2026-08-28T10:00:00Z");
  const records = [
    {
      market: "Azadpur",
      district: "Delhi",
      state: "Delhi",
      min_price: "1400",
      modal_price: "1600",
      max_price: "1700",
      arrival_date: "28/08/2026",
    },
    {
      market: "Lasalgaon",
      district: "Nashik",
      state: "Maharashtra",
      min_price: "1700",
      modal_price: "1900",
      max_price: "2000",
      arrival_date: "28/08/2026",
    },
    {
      market: "Azadpur",
      district: "Delhi",
      state: "Delhi",
      min_price: "1000",
      modal_price: "1200",
      max_price: "1400",
      arrival_date: "27/08/2026",
    },
  ];

  const rows = prepareComparisonRows(records, ["Azadpur", "Lasalgaon"], fakeToday);

  assert.equal(rows.length, 2);
  assert.equal(rows[0].mandi, "Lasalgaon");
  assert.equal(rows[1].mandi, "Azadpur");
});
