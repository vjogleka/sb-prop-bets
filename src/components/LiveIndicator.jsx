import { useState, useEffect } from 'react';

export default function LiveIndicator({ lastUpdated, error }) {
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    if (!lastUpdated) return;
    const tick = () => setSecondsAgo(Math.floor((Date.now() - lastUpdated.getTime()) / 1000));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [lastUpdated]);

  const formatTime = (s) => {
    if (s < 60) return `${s}s ago`;
    if (s < 3600) return `${Math.floor(s / 60)}m ago`;
    return `${Math.floor(s / 3600)}h ago`;
  };

  if (error) {
    return (
      <div className="py-3 text-center text-xs text-red">
        Having trouble connecting. Retrying...
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-1.5 py-3 text-xs text-text-tertiary">
      <span className="live-dot w-1.5 h-1.5 rounded-full bg-green" />
      <span>Live{lastUpdated ? ` · ${formatTime(secondsAgo)}` : ''}</span>
    </div>
  );
}
