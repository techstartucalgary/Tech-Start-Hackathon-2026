// Reusable pill badge, e.g. TEAM CONFIRMED, LEAD, CONFIRMED, LINKED, LIVE EVENT.
// `color` sets the text, dot, border and a faint fill; defaults to the primary green.
export default function StatusBadge({ label, color = 'var(--color-primary-green)', showDot = true }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '3px 10px',
        borderRadius: '999px',
        border: `1px solid color-mix(in srgb, ${color} 45%, transparent)`,
        background: `color-mix(in srgb, ${color} 12%, transparent)`,
        color,
        fontSize: '11px',
        fontWeight: 'var(--font-weight-bold)',
        letterSpacing: 'var(--letter-spacing-loose)',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      {showDot && (
        <span
          aria-hidden="true"
          style={{ width: '6px', height: '6px', borderRadius: '50%', background: color }}
        />
      )}
      {label}
    </span>
  );
}
