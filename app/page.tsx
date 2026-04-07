import Calendar from '@/components/Calendar';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-gray-100 dark:bg-gray-950">
      {/* Page heading */}
      <div className="mb-6 text-center fade-up">
        <h1
          className="text-3xl font-semibold text-gray-800 dark:text-gray-100 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          My Wall Calendar
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Select a date range · Add notes · Theme auto-adapts to each month
        </p>
      </div>

      {/* Calendar component */}
      <div className="w-full max-w-3xl fade-up" style={{ animationDelay: '0.1s' }}>
        <Calendar />
      </div>

      {/* Footer */}
      <p className="mt-6 text-[11px] text-gray-400 dark:text-gray-600 fade-up" style={{ animationDelay: '0.2s' }}>
        Notes saved automatically · Holiday markers: Indian &amp; International
      </p>
    </main>
  );
}
