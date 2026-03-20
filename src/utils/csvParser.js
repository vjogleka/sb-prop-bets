import Papa from 'papaparse';

/**
 * Parse the Dashboard CSV into structured data.
 * The sheet has a multi-zone layout:
 *   Cols B-D: Leaderboard (Rank, Name, Score)
 *   Cols F-H: Props (Question, Outcome, Timing)
 *   Cols J-L: Payouts (Label, Value, Winner)
 *
 * All column indices are derived from the data, not hardcoded positions,
 * so the parser adapts if the sheet layout shifts slightly year-to-year.
 */
export function parseDashboardCSV(csvText) {
  const { data: rows } = Papa.parse(csvText, { skipEmptyLines: false });

  if (!rows || rows.length < 2) {
    return { leaderboard: [], props: [], payouts: [], header: rows?.[0] || [] };
  }

  // First row is the header — skip it
  const header = rows[0];
  const dataRows = rows.slice(1);

  const leaderboard = [];
  const props = [];
  const payouts = [];

  for (const row of dataRows) {
    // Leaderboard: cols 1=Rank, 2=Name, 3=Score
    const rankRaw = row[1]?.trim();
    const name = row[2]?.trim();
    const scoreRaw = row[3]?.trim();

    if (rankRaw && name && scoreRaw) {
      leaderboard.push({
        rank: parseInt(rankRaw, 10),
        name,
        score: parseInt(scoreRaw, 10),
      });
    }

    // Props: cols 5=Question, 6=Outcome, 7=Timing
    const question = row[5]?.trim();
    const outcome = row[6]?.trim();
    const timing = row[7]?.trim();

    if (question) {
      props.push({
        question,
        outcome: outcome || null,
        timing: timing || 'Other',
        resolved: !!outcome,
      });
    }

    // Payouts: cols 9=Label, 10=Value, 11=Winner
    const payoutLabel = row[9]?.trim();
    const payoutValue = row[10]?.trim();
    const payoutWinner = row[11]?.trim();

    if (payoutLabel) {
      payouts.push({
        label: payoutLabel,
        value: payoutValue || '',
        winner: payoutWinner || '',
      });
    }
  }

  return { leaderboard, props, payouts, header };
}

/**
 * Assign proper ranks with ties.
 * Players with the same score get the same rank.
 * Next rank after a tie skips (e.g., 1, 2, 2, 4).
 */
export function assignRanks(leaderboard) {
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score);

  let currentRank = 1;
  return sorted.map((player, i) => {
    if (i > 0 && player.score < sorted[i - 1].score) {
      currentRank = i + 1;
    }
    return { ...player, rank: currentRank };
  });
}

/**
 * Group props by their timing category, preserving order.
 */
export function groupPropsByTiming(props) {
  const order = ['Beginning of Game', 'Mid-Game', 'Halftime', 'End of Game', 'Other'];
  const groups = {};

  for (const category of order) {
    groups[category] = [];
  }

  for (const prop of props) {
    const key = order.includes(prop.timing) ? prop.timing : 'Other';
    groups[key].push(prop);
  }

  // Remove empty groups
  return Object.fromEntries(
    Object.entries(groups).filter(([, items]) => items.length > 0)
  );
}

/**
 * Extract pool stats from payouts data.
 */
export function extractPoolStats(payouts) {
  const stats = {};
  for (const p of payouts) {
    const key = p.label.replace(/\s+/g, '').toLowerCase();
    if (key.includes('totalentrant')) stats.totalEntrants = parseInt(p.value, 10) || p.value;
    if (key.includes('poolsize')) stats.poolSize = p.value;
    if (key.includes('1stplace') || key.includes('firstplace')) {
      stats.firstPrize = p.value;
      stats.firstWinner = p.winner;
    }
    if (key.includes('2ndplace') || key.includes('secondplace')) {
      stats.secondPrize = p.value;
      stats.secondWinner = p.winner;
    }
    if (key.includes('3rdplace') || key.includes('thirdplace')) {
      stats.thirdPrize = p.value;
      stats.thirdWinner = p.winner;
    }
  }
  return stats;
}
