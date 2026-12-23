import { HOURS } from '@/lib/site';
import { HolidayRows } from './HolidayBanner';

export default function HoursList({ compact = false }) {
  return (
    <div className={`hours-list${compact ? ' compact' : ''}`}>
      {HOURS.map(([d, t]) => (
        <div key={d}><span>{d}</span><strong>{t}</strong></div>
      ))}
      <HolidayRows />
    </div>
  );
}
