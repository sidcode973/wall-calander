'use client';
import React, { useCallback } from 'react';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import DarkModeToggle from './DarkModeToggle';
import { useCalendar } from '@/hooks/useCalendar';
import { useNotes } from '@/hooks/useNotes';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MONTH_META, MONTHS } from '@/lib/months';

export default function Calendar() {
  const { state, prevMonth, nextMonth, setMode, handleDayClick, handleDayHover, clearSelection, getDayState } = useCalendar();
  const { viewYear, viewMonth, startDate, endDate, mode } = state;

  const meta = MONTH_META[viewMonth];
  const { theme, extractFromImage } = useThemeColor(meta.fallbackTheme);
  const { note, saveNote } = useNotes(startDate, endDate, viewYear, viewMonth);

  const onImageLoad = useCallback((img: HTMLImageElement) => {
    extractFromImage(img);
  }, [extractFromImage]);

  return (
    <div
      className="w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
      style={{ fontFamily: 'var(--font-body)' }}
    >
      {/* Header: spiral + hero image */}
      <CalendarHeader
        month={viewMonth}
        year={viewYear}
        imageUrl={meta.image}
        theme={theme}
        onImageLoad={onImageLoad}
      />

      {/* Top toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
        {/* Month nav */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300 text-sm"
          >
            ‹
          </button>
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200 w-36 text-center" style={{ fontFamily: 'var(--font-display)' }}>
            {MONTHS[viewMonth]} {viewYear}
          </span>
          <button
            onClick={nextMonth}
            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300 text-sm"
          >
            ›
          </button>
        </div>

        {/* Mode switcher */}
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-full p-[3px]">
          {(['range', 'single'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="text-[10px] px-3 py-1 rounded-full font-medium capitalize transition-all"
              style={mode === m ? {
                background: theme.accent,
                color: '#fff',
              } : {
                color: '#6b7280',
              }}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Dark mode toggle */}
        <DarkModeToggle />
      </div>

      {/* Body: notes + grid */}
      <div className="flex flex-col md:flex-row">
        {/* Notes panel - left on desktop, bottom on mobile */}
        <div className="w-full md:w-[200px] flex-shrink-0 order-2 md:order-1">
          <NotesPanel
            note={note}
            onNoteChange={saveNote}
            startDate={startDate}
            endDate={endDate}
            theme={theme}
          />
        </div>

        {/* Calendar grid - right on desktop */}
        <div className="flex-1 p-4 order-1 md:order-2">
          <CalendarGrid
            viewYear={viewYear}
            viewMonth={viewMonth}
            getDayState={getDayState}
            onDayClick={handleDayClick}
            onDayHover={handleDayHover}
            theme={theme}
          />

          {/* Clear + theme info bar */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full border-2 border-white shadow-sm"
                style={{ background: theme.accent }}
              />
              <span className="text-[10px] text-gray-400">Auto-theme from image</span>
            </div>
            {(startDate || endDate) && (
              <button
                onClick={clearSelection}
                className="text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 underline transition-colors"
              >
                Clear selection
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
