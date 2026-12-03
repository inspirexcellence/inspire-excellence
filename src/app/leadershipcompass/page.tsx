import { createMetadata } from '@/lib/metadata';
import { LeadershipCompassLanding } from '@/components/leadership-compass/LeadershipCompassLanding';

export const metadata = createMetadata({
  title: 'The Leadership Compass — A Digital Leadership Experience',
  description:
    'A guided digital experience that helps founders, entrepreneurs and senior leaders gain clarity, realign, and lead with greater intention.',
  path: '/leadershipcompass',
});

export default function LeadershipCompassOverviewPage() {
  return <LeadershipCompassLanding />;
}
