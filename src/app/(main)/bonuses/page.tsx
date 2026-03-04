import SectionHeader from '@/components/SectionHeader';
import ReferralLinks from '@/features/bonuses/components/ReferralLinks';
import BonusesStats from '@/features/bonuses/components/BonusesStats';

export default function Bonuses() {
  return (
    <>
      <SectionHeader title="Bonuses" className="text-white md:text-black" />
      <div className="mt-6 max-w-[47rem] space-y-5 md:mt-8">
        <BonusesStats />
        <ReferralLinks />
      </div>
    </>
  );
}
