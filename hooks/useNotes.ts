'use client';
import { useState, useEffect, useCallback } from 'react';

function buildKey(startDate: Date | null, endDate: Date | null, viewYear: number, viewMonth: number): string {
  if (!startDate) return `notes-month-${viewYear}-${viewMonth}`;
  const fmt = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  return `notes-range-${fmt(startDate)}-${fmt(endDate ?? startDate)}`;
}

export function useNotes(startDate: Date | null, endDate: Date | null, viewYear: number, viewMonth: number) {
  const key = buildKey(startDate, endDate, viewYear, viewMonth);
  const [note, setNote] = useState('');

  useEffect(() => {
    try {
      setNote(localStorage.getItem(key) ?? '');
    } catch { setNote(''); }
  }, [key]);

  const saveNote = useCallback((val: string) => {
    setNote(val);
    try { localStorage.setItem(key, val); } catch {}
  }, [key]);

  return { note, saveNote };
}
