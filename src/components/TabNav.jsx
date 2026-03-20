import { useRef, useEffect, useState } from 'react';

const TABS = [
  { id: 'leaderboard', label: 'Leaderboard' },
  { id: 'props', label: 'Props' },
  { id: 'info', label: 'Info' },
];

export default function TabNav({ activeTab, onTabChange }) {
  const tabRefs = useRef({});
  const containerRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const el = tabRefs.current[activeTab];
    const container = containerRef.current;
    if (el && container) {
      const containerRect = container.getBoundingClientRect();
      const tabRect = el.getBoundingClientRect();
      setIndicator({
        left: tabRect.left - containerRect.left,
        width: tabRect.width,
      });
    }
  }, [activeTab]);

  return (
    <nav className="sticky top-0 z-20 bg-bg border-b border-border">
      <div ref={containerRef} className="relative flex px-5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => (tabRefs.current[tab.id] = el)}
            onClick={() => onTabChange(tab.id)}
            className={`py-3 mr-6 text-sm font-semibold transition-colors ${
              activeTab === tab.id ? 'text-text-primary' : 'text-text-tertiary'
            }`}
          >
            {tab.label}
          </button>
        ))}
        <div
          className="tab-underline absolute bottom-0 h-0.5 bg-text-primary rounded-full"
          style={{ left: indicator.left, width: indicator.width }}
        />
      </div>
    </nav>
  );
}
