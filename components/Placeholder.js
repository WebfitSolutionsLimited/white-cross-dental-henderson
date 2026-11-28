import { SHOW_PLACEHOLDERS } from '@/lib/site';

// Dashed "content needed" box. Renders on preview/local only, never in production.
export default function Placeholder({ label, className = '' }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <div className={`placeholder ${className}`}>
      <span>Content needed from clinic</span>
      <strong>{label}</strong>
    </div>
  );
}
