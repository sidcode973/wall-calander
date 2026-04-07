'use client';
import { useState, useCallback } from 'react';

export interface CalendarState {
  viewYear: number;
  viewMonth: number;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  mode: 'range' | 'single';
}

function toKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function useCalendar() {
  const now = new Date();
  const [state, setState] = useState<CalendarState>({
    viewYear: now.getFullYear(),
    viewMonth: now.getMonth(),
    startDate: null,
    endDate: null,
    hoverDate: null,
    mode: 'range',
  });

  const prevMonth = useCallback(() => {
    setState(s => {
      let m = s.viewMonth - 1, y = s.viewYear;
      if (m < 0) { m = 11; y--; }
      return { ...s, viewMonth: m, viewYear: y, startDate: null, endDate: null, hoverDate: null };
    });
  }, []);

  const nextMonth = useCallback(() => {
    setState(s => {
      let m = s.viewMonth + 1, y = s.viewYear;
      if (m > 11) { m = 0; y++; }
      return { ...s, viewMonth: m, viewYear: y, startDate: null, endDate: null, hoverDate: null };
    });
  }, []);

  const setMode = useCallback((mode: 'range' | 'single') => {
    setState(s => ({ ...s, mode, startDate: null, endDate: null, hoverDate: null }));
  }, []);

  const handleDayClick = useCallback((date: Date) => {
    setState(s => {
      if (s.mode === 'single') {
        return { ...s, startDate: date, endDate: date, hoverDate: null };
      }
      if (!s.startDate || (s.startDate && s.endDate)) {
        return { ...s, startDate: date, endDate: null, hoverDate: null };
      }
      const end = date < s.startDate ? s.startDate : date;
      const start = date < s.startDate ? date : s.startDate;
      return { ...s, startDate: start, endDate: end, hoverDate: null };
    });
  }, []);

  const handleDayHover = useCallback((date: Date) => {
    setState(s => {
      if (s.mode === 'range' && s.startDate && !s.endDate) {
        return { ...s, hoverDate: date };
      }
      return s;
    });
  }, []);

  const clearSelection = useCallback(() => {
    setState(s => ({ ...s, startDate: null, endDate: null, hoverDate: null }));
  }, []);

  const getDayState = useCallback((date: Date): {
    isStart: boolean; isEnd: boolean; isInRange: boolean; isToday: boolean;
  } => {
    const { startDate, endDate, hoverDate, mode } = state;
    const effectiveEnd = mode === 'range' && startDate && !endDate && hoverDate ? hoverDate : endDate;
    const isStart = !!startDate && toKey(date) === toKey(startDate);
    const isEnd = !!effectiveEnd && toKey(date) === toKey(effectiveEnd);
    let isInRange = false;
    if (startDate && effectiveEnd) {
      const lo = startDate < effectiveEnd ? startDate : effectiveEnd;
      const hi = startDate < effectiveEnd ? effectiveEnd : startDate;
      isInRange = date > lo && date < hi;
    }
    const isToday = toKey(date) === toKey(now);
    return { isStart, isEnd, isInRange, isToday };
  }, [state]);

  return { state, prevMonth, nextMonth, setMode, handleDayClick, handleDayHover, clearSelection, getDayState };
}
