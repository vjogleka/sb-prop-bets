import CONFIG from '../config';

export default function InfoPanel({ poolStats }) {
  return (
    <div className="pb-6">
      {/* Payouts */}
      <div className="px-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary py-3">
          Payouts
        </h3>
        {[
          { label: '1st Place', prize: poolStats?.firstPrize, winner: poolStats?.firstWinner },
          { label: '2nd Place', prize: poolStats?.secondPrize, winner: poolStats?.secondWinner },
          { label: '3rd Place', prize: poolStats?.thirdPrize, winner: poolStats?.thirdWinner },
        ].map((p, i) => (
          <div
            key={p.label}
            className={`flex items-center justify-between py-3.5 ${
              i > 0 ? 'border-t border-border' : ''
            }`}
          >
            <div>
              <div className="text-sm font-medium text-text-primary">{p.label}</div>
              {p.winner && (
                <div className="text-xs text-text-tertiary mt-0.5">{p.winner}</div>
              )}
            </div>
            <span className="text-sm font-semibold text-green">{p.prize || '—'}</span>
          </div>
        ))}
      </div>

      <div className="h-2 bg-bg-secondary" />

      {/* Pool Details */}
      <div className="px-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary py-3">
          Pool Details
        </h3>
        {[
          { label: 'Entry Fee', value: `$${CONFIG.ENTRY_FEE}` },
          { label: 'Total Pool', value: poolStats?.poolSize || '—' },
          { label: 'Players', value: poolStats?.totalEntrants || '—' },
          { label: 'Payout Split', value: `${Math.round(CONFIG.PAYOUT_SPLIT.first * 100)}% / ${Math.round(CONFIG.PAYOUT_SPLIT.second * 100)}% / ${Math.round(CONFIG.PAYOUT_SPLIT.third * 100)}%` },
        ].map((item, i) => (
          <div
            key={item.label}
            className={`flex items-center justify-between py-3 ${
              i > 0 ? 'border-t border-border' : ''
            }`}
          >
            <span className="text-sm text-text-secondary">{item.label}</span>
            <span className="text-sm font-semibold text-text-primary">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="h-2 bg-bg-secondary" />

      {/* Rules */}
      <div className="px-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary py-3">
          Rules
        </h3>
        <ul className="space-y-3 pb-2">
          {[
            'Each correct prop bet answer is worth 1 point.',
            'The player with the most points wins.',
            'Tiebreakers: (1) Which team wins, (2) Score difference, (3) Total points scored — closest without going over.',
            'Scores update live during the game.',
          ].map((rule, i) => (
            <li key={i} className="text-sm text-text-secondary leading-relaxed">
              {rule}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
