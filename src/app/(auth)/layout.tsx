import Logo from '@/components/Logo';
import Stepper from '@/features/auth/components/Stepper';
import Circles from '@/features/auth/components/Circles';

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="relative h-svh grid-cols-[45%,55%] lg:grid">
      <div className="hidden lg:block">
        <div className="fixed inset-y-0 left-0 flex w-[45%] flex-col items-center overflow-hidden bg-primary-blue px-10 pt-32 min-[1600px]:items-end">
          <Circles />
          <div className="relative h-full max-w-[21.938rem]">
            <Logo color="white" />
            <Stepper />
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
