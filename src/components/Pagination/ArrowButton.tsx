import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface ArrowButtonProps {
  direction: 'right' | 'left';
  currentPage: number;
  setCurrentPage: (value: number) => void;
  totalPages: number;
}

export default function ArrowButton({
  direction,
  currentPage,
  setCurrentPage,
  totalPages,
}: ArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={() =>
        direction === 'left' ? setCurrentPage(currentPage - 1) : setCurrentPage(currentPage + 1)
      }
      disabled={direction === 'left' ? currentPage === 1 : currentPage + 1 > totalPages}
      className="border-grey3 px- flex size-[27px] items-center justify-center rounded-[6px] border disabled:cursor-not-allowed disabled:opacity-30"
    >
      {direction === 'left' ? (
        <div className="text-grey3 rounded-full p-2">
          <FiChevronLeft className="text-sm" />
        </div>
      ) : (
        <div className="text-grey3 rounded-full p-2">
          <FiChevronRight className="text-sm" />
        </div>
      )}
    </button>
  );
}
