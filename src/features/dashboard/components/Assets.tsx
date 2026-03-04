import { Suspense } from 'react';
import AssetsList from './AssetsList';
import AssetsLoader from './AssetsLoader';

export default function Assets() {
  return (
    <div className="rounded-[1.25rem] bg-white py-3 dark:bg-[#0A0A0A] md:px-6">
      <h4 className="text-sm font-bold">Assets</h4>
      <Suspense fallback={<AssetsLoader />}>
        <AssetsList />
      </Suspense>
    </div>
  );
}
