'use client';
import React, { useCallback } from 'react';
import { WEEKDAYS } from '@/lib/months';
import CalendarDay from './CalendarDay';
import { ThemeColors } from '@/hooks/useThemeColor';

interface Props {
  viewYear: number;
  viewMonth: number;
  getDayState: (date: Date) => {
    isStart: boolean; isEnd: boolean; isInRange: boolean; isToday: boolean;
  };
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date) => void;
  theme: ThemeColors;
}

export default function CalendarGrid({ viewYear, viewMonth, getDayState, onDayClick, onDayHover, theme }: Props) {
  const buildCells = useCallback(() => {
    const first = new Date(viewYear, viewMonth, 1);
    let startDow = first.getDay();
    startDow = startDow === 0 ? 6 : startDow - 1; // Mon=0 ... Sun=6

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
    const total = Math.ceil((startDow + daysInMonth) / 7) * 7;

    return Array.from({ length: total }, (_, i) => {
      let day: number, month: number, year: number, isOther = false;
      if (i < startDow) {
        day = prevMonthDays - startDow + i + 1;
        month = viewMonth - 1; year = viewYear;
        if (month < 0) { month = 11; year--; }
        isOther = true;
      } else if (i >= startDow + daysInMonth) {
        day = i - startDow - daysInMonth + 1;
        month = viewMonth + 1; year = viewYear;
        if (month > 11) { month = 0; year++; }
        isOther = true;
      } else {
        day = i - startDow + 1; month = viewMonth; year = viewYear;
      }

      const dow = (startDow + i) % 7;
      const date = new Date(year, month, day);
      const { isStart, isEnd, isInRange, isToday } = getDayState(date);

      return { day, month, year, isOther, isSat: dow === 5, isSun: dow === 6, isStart, isEnd, isInRange, isToday, date };
    });
  }, [viewYear, viewMonth, getDayState]);

  const cells = buildCells();

  return (
    <div>
      {/* Week day headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map((d, i) => (
          <div
            key={d}
            className="text-center py-1"
            style={{
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.5px',
              color: i === 5 ? theme.accent : i === 6 ? '#ef5350' : undefined,
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-[2px]">
        {cells.map((c, idx) => (
          <CalendarDay
            key={idx}
            day={c.day}
            month={c.month}
            year={c.year}
            isOtherMonth={c.isOther}
            isSaturday={c.isSat}
            isSunday={c.isSun}
            isStart={c.isStart}
            isEnd={c.isEnd}
            isInRange={c.isInRange}
            isToday={c.isToday}
            theme={theme}
            onClick={() => !c.isOther && onDayClick(c.date)}
            onMouseEnter={() => !c.isOther && onDayHover(c.date)}
          />
        ))}
      </div>
    </div>
  );
}
