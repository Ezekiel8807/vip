import SectionHeader from '@/components/SectionHeader';
import Container from '@/components/Container';

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      <SectionHeader title="KYC Verification" showBackButton />
      <div className="bg-card-background mt-8 max-w-[44rem] rounded-2xl sm:p-6">{children}</div>
    </Container>
  );
}
