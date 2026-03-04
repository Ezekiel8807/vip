import SectionHeader from '@/components/SectionHeader';
import SecurityOptions from '@/features/settings/components/SecurityOptions';

export default function Security() {
  return (
    <div className="lg:hidden">
      <SectionHeader
        title="Security Settings"
        description="Manage features to keep your data and device protected."
        showBackButton
      />
      <SecurityOptions className="mt-4" />
    </div>
  );
}
