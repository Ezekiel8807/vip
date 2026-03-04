import BonusesTable from '@/features/bonuses/components/BonusesTable';
import RedeemBonuses from '@/features/bonuses/components/RedeemBonuses';

export default function ViewBonuses() {
  return (
    <div className="mt-6 space-y-5 md:mt-8">
      <RedeemBonuses />
      <BonusesTable />
    </div>
  );
}
