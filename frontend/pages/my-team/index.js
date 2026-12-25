import GroupBanner from '../../components/group-banner/group-banner';
import { mockTeam } from '../../components/team-info-card/mock-team';

export default function MyTeamPage() {
  return (
    <div style={{
      width: '100vw',
      minHeight: 'var(--page-height)',
      margin: 0,
      padding: '40px',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-family-primary)',
      background: 'var(--color-primary-dark-background)'
    }}>
      <GroupBanner team={mockTeam} />
    </div>
  );
}
