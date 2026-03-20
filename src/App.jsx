import { useState } from 'react';
import useSheetData from './hooks/useSheetData';
import Header from './components/Header';
import TabNav from './components/TabNav';
import Leaderboard from './components/Leaderboard';
import PropsTracker from './components/PropsTracker';
import InfoPanel from './components/InfoPanel';
import LiveIndicator from './components/LiveIndicator';

export default function App() {
  const { data, error, loading, lastUpdated } = useSheetData();
  const [activeTab, setActiveTab] = useState('leaderboard');

  if (loading && !data) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-3">
        <div className="text-3xl">🏈</div>
        <div className="text-sm text-text-tertiary">Loading scores...</div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto">
      <Header poolStats={data?.poolStats} />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 scroll-area overflow-y-auto">
        {activeTab === 'leaderboard' && (
          <Leaderboard
            leaderboard={data?.leaderboard || []}
            poolStats={data?.poolStats}
            totalProps={data?.totalProps || 0}
          />
        )}
        {activeTab === 'props' && (
          <PropsTracker
            propsByTiming={data?.propsByTiming || {}}
            totalResolved={data?.totalResolved || 0}
            totalProps={data?.totalProps || 0}
          />
        )}
        {activeTab === 'info' && (
          <InfoPanel
            poolStats={data?.poolStats}
            payouts={data?.payouts || []}
          />
        )}
      </main>

      <LiveIndicator lastUpdated={lastUpdated} error={error} />
    </div>
  );
}
