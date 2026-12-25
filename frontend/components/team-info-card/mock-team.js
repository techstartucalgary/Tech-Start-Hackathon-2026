// Frontend-only mock data (no backend yet). Set to null to preview the "no team" state.
export const mockTeam = {
  name: 'Prairie Protocol',
  tagline: 'Climate resilience · AI crop intelligence',
  track: 'Climate resilience',
  // TODO (spec §12): capacity and status are not defined yet, so they are mocked here.
  capacity: 5,
  status: 'Team confirmed',
  members: [
    { id: 1, fullName: 'Avery Morgan' },
    { id: 2, fullName: 'Jordan Lee' },
    { id: 3, fullName: 'Noor Shah' },
    { id: 4, fullName: 'Riley Kim' },
  ],
};