/**
 * Pool configuration — update these values each year.
 * Everything else (questions, participants, scores) comes from the sheet.
 */
const CONFIG = {
  // Google Sheet settings
  SPREADSHEET_ID: '1IBUD4gx-L7sf5eHcPyRBdzu3XZiPNvnJsBA18I4nd2Y',
  SHEET_DASHBOARD: 'Dashboard',

  // Polling
  POLL_INTERVAL_MS: 20_000, // 20 seconds

  // Display
  POOL_YEAR: 2026,
  POOL_NAME: 'Super Bowl Prop Bet Pool',
  ENTRY_FEE: 15,

  // Payout split (for Info tab display)
  PAYOUT_SPLIT: { first: 0.55, second: 0.30, third: 0.15 },
};

export function getSheetUrl(sheetName) {
  return `https://docs.google.com/spreadsheets/d/${CONFIG.SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
}

export default CONFIG;
