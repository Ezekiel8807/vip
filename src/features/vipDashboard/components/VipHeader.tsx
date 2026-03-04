'use client';

interface VipHeaderProps {
    initials?: string;
    fullName?: string;
    tier?: string;
}

export default function VipHeader({ initials = 'DA', fullName = 'David Adeleke', tier = 'VIP MEMBER' }: VipHeaderProps) {
    return (
        <>
            {/* Profile Section */}
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#2c5fb3] flex items-center justify-center font-semibold text-white">
                    {initials}
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="font-semibold text-sm text-white">
                            Hi, {fullName}
                        </h2>
                        <span className="bg-[#d4a44b] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {tier}
                        </span>
                    </div>

                    <p className="text-xs text-blue-100">
                        Welcome to your liquidity provider dashboard
                    </p>
                </div>
            </div>
        </>
    );
}
