import SectionHeader from '@/components/SectionHeader';
import Container from '@/components/Container';
import NavLinks from '../../../../features/settings/components/SecurityOptions';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      <div className="hidden lg:block">
        <SectionHeader
          title="Security Settings"
          description="Manage features to keep your data and device protected."
          showBackButton
        />
      </div>
      <div className="lg:mt-8 lg:flex lg:gap-2.5">
        <NavLinks className="hidden lg:block" />
        {children}
      </div>
    </Container>
  );
}
