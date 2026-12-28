/**
 * Latest published county figures. The homepage snapshot and /resources/utah-market-update
 * both read from here, so each month's numbers only need changing in this file.
 */
export const MARKET_PERIOD = "December 2026";
export const PREVIOUS_PERIOD = "November 2026";
export const MARKET_POST = {
  label: "December 2026 market update",
  href: "/blog/utah-december-2026-market-update",
};

export const MARKET_COUNTIES = [
  {
    name: "Utah County",
    stats: [
      { label: "Avg Days on Market", value: "85", previous: "78" },
      { label: "Avg List Price", value: "$730K", previous: "$640K" },
      { label: "Avg Sold Price", value: "$701K", previous: "$635K" },
      { label: "Number of Sales", value: "436", previous: "500" },
    ],
  },
  {
    name: "Salt Lake County",
    stats: [
      { label: "Avg Days on Market", value: "80", previous: "68" },
      { label: "Avg List Price", value: "$648K", previous: "$657K" },
      { label: "Avg Sold Price", value: "$632K", previous: "$639K" },
      { label: "Number of Sales", value: "615", previous: "698" },
    ],
  },
];
