export interface MonthMeta {
  image: string;
  fallbackTheme: string; // hex color fallback if color extraction fails
}

export const MONTH_META: MonthMeta[] = [
  { image: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#1565C0' }, // Jan - winter blue
  { image: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#AD1457' }, // Feb - pink blossoms
  { image: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#2E7D32' }, // Mar - spring green
  { image: 'https://images.unsplash.com/photo-1490750967868-88df5691cc22?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#E65100' }, // Apr - blossoms
  { image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#00695C' }, // May
  { image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#0277BD' }, // Jun - beach
  { image: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#558B2F' }, // Jul - summer
  { image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#6A1B9A' }, // Aug - sky
  { image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#BF360C' }, // Sep - autumn
  { image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#E65100' }, // Oct - fall
  { image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#4E342E' }, // Nov
  { image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900&q=80&auto=format&fit=crop', fallbackTheme: '#1A237E' }, // Dec - winter
];

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

export const WEEKDAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
