import Card from '../card/card';
import StatusBadge from '../status-badge/status-badge';

function SproutIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </svg>
  );
}

// Banner at the top of the My Team workspace: group identity and status.
// Invite buttons from the Figma are intentionally left out of the first build (D-24).
export default function GroupBanner({ team }) {
  return (
    <Card
      style={{
        padding: '24px 28px',
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        background:
          'linear-gradient(90deg, rgba(77, 214, 168, 0.10) 0%, rgb(19, 19, 19) 45%, rgb(26, 26, 26) 100%)',
        border: '1px solid rgba(77, 214, 168, 0.2)',
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          background: 'var(--color-primary-green)',
          color: 'var(--color-primary-dark-background)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SproutIcon />
      </div>

      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'var(--font-weight-bold)', lineHeight: 1.2 }}>
            {team.name}
          </h1>
          <StatusBadge label={team.status} />
        </div>
        <p
          style={{
            marginTop: '4px',
            color: 'var(--color-secondary-blue)',
            fontSize: '12px',
            fontWeight: 'var(--font-weight-bold)',
            letterSpacing: 'var(--letter-spacing-relaxed)',
            textTransform: 'uppercase',
          }}
        >
          {team.track} · {team.members.length} of {team.capacity} members
        </p>
      </div>
    </Card>
  );
}
