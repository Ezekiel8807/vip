import React from 'react';

export default function Updates() {
  return (
    <div className="rounded-20 flex h-[21.188rem] flex-col bg-white lg:px-6 lg:py-3">
      <h4 className="text-sm font-bold">Updates</h4>
      <div className="rounded-20 primary-border mt-2 grid flex-grow place-content-center border text-xs lg:border-none">
        {/* TODO: Updates will be dynamic */}
        No Updates
      </div>
    </div>
  );
}
