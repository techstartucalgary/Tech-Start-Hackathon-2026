import TeamInfoCard from '../../components/team-info-card/team-info-card';
import ResourcesCard from '../../components/resources-card/resources-card';
import { mockTeam } from '../../components/team-info-card/mock-team';

const columnStyle = {
  flex: '1 1 360px',
  maxWidth: '720px',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
};

export default function DashboardPage() {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      gap: '24px',
      width: '100vw',
      minHeight: 'var(--page-height)',
      margin: 0,
      padding: '40px',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-family-primary)',
      background: 'var(--color-primary-dark-background)'
    }}>
      {/* Left half */}
      <div style={columnStyle}>
        <TeamInfoCard team={mockTeam} />
      </div>

      {/* Right half: Resources and Help sits at the top */}
      <div style={columnStyle}>
        <ResourcesCard />
      </div>
    </div>
  );
}
