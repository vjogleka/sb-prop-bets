import CONFIG from '../config';

export default function Header({ poolStats }) {
  const entrants = poolStats?.totalEntrants || '—';
  const poolSize = poolStats?.poolSize || '—';

  return (
    <header className="px-5 pt-14 pb-4">
      <p className="text-text-secondary text-sm font-medium">
        {CONFIG.POOL_NAME}
      </p>
      <h1 className="text-3xl font-black tracking-tight mt-0.5">
        {CONFIG.POOL_YEAR}
      </h1>
      <div className="flex items-center gap-4 mt-3 text-sm text-text-secondary">
        <span>{entrants} players</span>
        <span>{poolSize} pool</span>
      </div>
    </header>
  );
}
