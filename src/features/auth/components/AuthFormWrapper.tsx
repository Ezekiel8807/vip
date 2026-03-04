import BackButton from '@/components/GoBackButton';

interface AuthFormWrapperProps {
  title?: string;
  description?: React.ReactNode;
  showBackButton?: boolean;
  children: React.ReactNode;
}

export default function AuthFormWrapper({
  title,
  description,
  showBackButton = true,
  children,
}: AuthFormWrapperProps) {
  return (
    <article className="p-5 pt-8 lg:pb-4 lg:pl-[4.5rem] lg:pr-4 lg:pt-32">
      <div className="mx-auto max-w-[25.875rem] space-y-5 lg:mx-0">
        <header className="flex flex-col gap-2 text-2xl font-bold min-[404px]:flex-row min-[404px]:items-center">
          {showBackButton && <BackButton />}
          {title}
        </header>
        <div className="text-sm">{description}</div>
        {children}
      </div>
    </article>
  );
}
