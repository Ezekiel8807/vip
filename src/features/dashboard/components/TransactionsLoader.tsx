import AssetsLoader from './AssetsLoader';

export default function TransactionsLoader() {
  return (
    <div className="flex h-full flex-col overflow-x-auto overflow-y-auto bg-white dark:bg-[#0A0A0A] lg:rounded-[1.25rem] lg:px-6 lg:py-3">
      <h3 className="text-14 bg-white font-bold dark:bg-[#0A0A0A]">Transactions</h3>
      <AssetsLoader />
    </div>
  );
}
