import Container from '@/components/Container';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="bg-primary-blue dark:bg-primary-blue sm:bg-primary-blue md:bg-off-white md:dark:bg-[#121212]">
      {children}
    </Container>
  );
}
