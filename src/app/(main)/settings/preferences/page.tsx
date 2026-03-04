import SectionHeader from '@/components/SectionHeader';
import Container from '@/components/Container';
import Currency from '@/features/settings/components/Currency';
// import Notifications from '@/features/settings/components/Notifications';
import ThemeMode from '@/features/settings/components/ThemeMode';

export default function Preferences() {
  return (
    <Container>
      <SectionHeader title="Preferences" showBackButton />
      <div className="bg-card-background w-full space-y-4 rounded-xl pt-6 sm:mt-8 sm:max-w-[47rem] sm:p-6">
        <Currency />
        {/* <Notifications /> */}
        <ThemeMode />
      </div>
    </Container>
  );
}
