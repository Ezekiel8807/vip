import SectionHeader from '@/components/SectionHeader';
import LeadershipTable from '@/features/bonuses/components/Leaderboard';
import React from 'react';

export default function page() {
  return (
    <section>
      <SectionHeader title="Bonuses" className="text-white md:text-black" />
      <LeadershipTable />
    </section>
  );
}
