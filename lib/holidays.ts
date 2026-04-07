export type HolidayType = 'national' | 'religious' | 'international';

export interface Holiday {
  name: string;
  type: HolidayType;
}

// Key format: "MM-DD"
export const HOLIDAYS: Record<string, Holiday> = {
  '01-01': { name: "New Year's Day", type: 'national' },
  '01-14': { name: 'Makar Sankranti', type: 'religious' },
  '01-23': { name: 'Netaji Subhas Chandra Bose Jayanti', type: 'national' },
  '01-26': { name: 'Republic Day', type: 'national' },
  '02-14': { name: "Valentine's Day", type: 'international' },
  '03-08': { name: "Int'l Women's Day", type: 'international' },
  '03-21': { name: 'World Poetry Day', type: 'international' },
  '03-25': { name: 'Holi', type: 'religious' },
  '04-07': { name: 'World Health Day', type: 'international' },
  '04-14': { name: 'Ambedkar Jayanti / Baisakhi', type: 'national' },
  '04-18': { name: 'Good Friday', type: 'religious' },
  '04-20': { name: 'Easter Sunday', type: 'religious' },
  '04-22': { name: 'Earth Day', type: 'international' },
  '05-01': { name: 'International Labour Day', type: 'national' },
  '05-11': { name: 'National Technology Day', type: 'national' },
  '06-05': { name: 'World Environment Day', type: 'international' },
  '06-21': { name: 'International Yoga Day', type: 'international' },
  '07-11': { name: 'World Population Day', type: 'international' },
  '08-15': { name: 'Independence Day', type: 'national' },
  '09-05': { name: "Teacher's Day", type: 'national' },
  '09-14': { name: 'Hindi Diwas', type: 'national' },
  '10-02': { name: 'Gandhi Jayanti', type: 'national' },
  '10-16': { name: 'World Food Day', type: 'international' },
  '10-24': { name: 'United Nations Day', type: 'international' },
  '10-31': { name: 'Halloween / Sardar Patel Jayanti', type: 'national' },
  '11-14': { name: "Children's Day (Nehru Jayanti)", type: 'national' },
  '12-01': { name: 'World AIDS Day', type: 'international' },
  '12-25': { name: 'Christmas Day', type: 'religious' },
  '12-31': { name: "New Year's Eve", type: 'international' },
};

export function getHoliday(month: number, day: number): Holiday | null {
  const key = `${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return HOLIDAYS[key] ?? null;
}
