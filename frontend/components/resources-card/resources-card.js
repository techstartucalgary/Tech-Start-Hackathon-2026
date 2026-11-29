import Link from 'next/link';
import Card from '../card/card';

const buttonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  padding: '14px 24px',
  borderRadius: '14px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  fontWeight: 'var(--font-weight-bold)',
  textDecoration: 'none',
};

export default function ResourcesCard() {
  return (
    <Card style={{ padding: '28px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ textAlign: 'left' }}>
          <h2
            style={{
              fontSize: 'var(--text-card-title-size)',
              fontWeight: 'var(--font-weight-bold)',
            }}
          >
            Resources and Help
          </h2>
          <p
            style={{
              marginTop: '8px',
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: 'var(--text-card-subtitle-size)',
            }}
          >
            Guidance for your experience
          </p>
        </div>
        <Link href="/resources" style={buttonStyle}>
          <span aria-hidden="true">↗</span>
          Open resources
        </Link>
      </div>
    </Card>
  );
}
