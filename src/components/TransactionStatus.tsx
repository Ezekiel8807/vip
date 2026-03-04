export default function TransactionStatus({ status }: { status: TransactionStatus | undefined }) {
  switch (status) {
    case 'success': {
      return <span className="text-xs text-tertiary-green">Completed</span>;
    }
    case 'pending': {
      return <span className="text-xs text-grey-3">Pending</span>;
    }
    default:
      return <span className="text-xs text-tertiary-red">Failed</span>;
  }
}
