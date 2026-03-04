'use client';

import { useUser } from '@/providers/UserProvider';
import { useRouter } from 'nextjs-toploader/app';
import { PATHS } from '@/constants/paths';
import { Button } from '../../../components/ui/button';

export default function AccountInformation() {
  const { user } = useUser();
  const router = useRouter();
  return (
    <div className="rounded-b-3xl px-6 py-10 md:px-0 lg:pb-4 lg:pt-8">
      <div className="flex flex-1 flex-col items-center justify-center pb-20 pt-8 md:pb-0 md:pt-0">
        <div className="grid size-14 place-content-center rounded-full bg-[#0053B4] text-2xl font-medium uppercase text-white">
          {user?.user.firstName?.[0]}
          {user?.user.lastName?.[0]}
        </div>
        <p className="mt-4 text-center text-2xl font-bold text-white lg:text-black lg:dark:text-white">
          {user?.user.firstName} {user?.user.lastName}
        </p>
        {user?.user.userprofile.username && (
          <div className="mt-2.5 rounded-[11px] bg-[rgba(255,255,255,0.11)] px-3.5 py-0.5 text-xs leading-6 text-white lg:bg-[#F7F7F7]/70 lg:text-black">
            @{user.user.userprofile.username}
          </div>
        )}
        <Button
          className="mt-5 hidden w-[9.375rem] lg:block"
          onClick={() => router.push(PATHS.editProfile)}
        >
          Edit Profile
        </Button>
        <Button
          variant="sky-blue"
          className="mt-5 w-[9.375rem] lg:hidden"
          onClick={() => router.push(PATHS.editProfile)}
        >
          Edit Profile
        </Button>
        {/* <p className="mt-2 text-sm text-[#E0C224]">🔥 Master Trader</p>
      <p className="text-xs">878/1000</p> */}
      </div>
    </div>
  );
}
