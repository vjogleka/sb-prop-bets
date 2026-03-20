import ProgressBar from './ProgressBar';

export default function PropsTracker({ propsByTiming, totalResolved, totalProps }) {
  return (
    <div className="pb-6">
      <ProgressBar resolved={totalResolved} total={totalProps} />

      {Object.entries(propsByTiming).map(([timing, questions], groupIdx) => {
        const resolvedCount = questions.filter(q => q.resolved).length;

        return (
          <div key={timing}>
            {/* Section divider */}
            {groupIdx > 0 && <div className="h-2 bg-bg-secondary" />}

            {/* Section header */}
            <div className="flex items-center justify-between px-5 py-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                {timing}
              </h3>
              <span className="text-xs text-text-tertiary">
                {resolvedCount}/{questions.length}
              </span>
            </div>

            {/* Questions */}
            <div className="px-5">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className={`py-3.5 ${
                    i > 0 ? 'border-t border-border' : ''
                  }`}
                >
                  <p className="text-sm text-text-primary leading-relaxed pr-2">
                    {q.question}
                  </p>
                  {q.resolved ? (
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <svg className="w-3.5 h-3.5 text-green shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm font-semibold text-green">
                        {q.outcome}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs text-text-tertiary mt-1.5">
                      Pending
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
