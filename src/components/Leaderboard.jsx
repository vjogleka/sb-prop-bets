import { useState, useRef, useEffect } from 'react';
import PlayerSearch from './PlayerSearch';

export default function Leaderboard({ leaderboard, poolStats, totalProps }) {
  const [highlightName, setHighlightName] = useState(null);
  const highlightRef = useRef(null);

  useEffect(() => {
    if (highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightName]);

  // Match prizes from sheet winner data to player names
  const winnerPrizes = {};
  if (poolStats?.firstWinner) {
    winnerPrizes[poolStats.firstWinner.split('--')[0].trim().toLowerCase()] = poolStats.firstPrize;
  }
  if (poolStats?.secondWinner) {
    winnerPrizes[poolStats.secondWinner.split('--')[0].trim().toLowerCase()] = poolStats.secondPrize;
  }
  if (poolStats?.thirdWinner) {
    winnerPrizes[poolStats.thirdWinner.split('--')[0].trim().toLowerCase()] = poolStats.thirdPrize;
  }

  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="pb-6">
      <PlayerSearch
        onSearch={(q) => setHighlightName(q)}
        onClear={() => setHighlightName(null)}
      />

      {/* Top 3 */}
      <div className="px-5 mb-2">
        {top3.map((player, i) => {
          const isMatch = highlightName && player.name.toLowerCase().includes(highlightName);
          const prize = winnerPrizes[player.name.toLowerCase()];
          const position = i + 1;

          return (
            <div
              key={`top-${player.name}-${i}`}
              ref={isMatch ? highlightRef : null}
              className={`flex items-center py-4 ${
                i > 0 ? 'border-t border-border' : ''
              } ${isMatch ? 'highlight-row' : ''}`}
            >
              <div className="w-10 shrink-0">
                <RankBadge position={position} />
              </div>
              <div className="flex-1 min-w-0 ml-1">
                <span className="text-[15px] font-semibold text-text-primary truncate block">
                  {player.name}
                </span>
                {prize && (
                  <span className="text-xs text-green font-medium">{prize}</span>
                )}
              </div>
              <div className="text-right ml-3">
                <span className="text-xl font-bold tabular text-text-primary">
                  {player.score}
                </span>
                <span className="text-xs text-text-tertiary font-medium ml-0.5">
                  /{totalProps}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-2 bg-bg-secondary" />

      {/* Rest of leaderboard */}
      <div className="px-5">
        {rest.map((player, i) => {
          const isMatch = highlightName && player.name.toLowerCase().includes(highlightName);
          return (
            <div
              key={`row-${player.name}-${i}`}
              ref={isMatch ? highlightRef : null}
              className={`flex items-center py-3 ${
                i > 0 ? 'border-t border-border' : ''
              } ${isMatch ? 'highlight-row' : ''}`}
            >
              <span className="w-10 text-sm tabular text-text-tertiary font-medium shrink-0">
                {player.rank}
              </span>
              <span className="flex-1 text-sm text-text-primary truncate font-medium ml-1">
                {player.name}
              </span>
              <span className="text-sm font-semibold tabular text-text-primary ml-3">
                {player.score}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RankBadge({ position }) {
  if (position === 1) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">
        1
      </span>
    );
  }
  if (position === 2) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-xs font-bold">
        2
      </span>
    );
  }
  if (position === 3) {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-50 text-orange-600 text-xs font-bold">
        3
      </span>
    );
  }
  return null;
}
