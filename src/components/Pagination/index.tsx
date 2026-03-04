'use client';

import { useMemo } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'nextjs-toploader/app';
import NumberButton from './NumberButton';
import ArrowButton from './ArrowButton';

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  paginationClassName?: string;
}

export default function Pagination({
  totalItems,
  itemsPerPage,
  paginationClassName = '',
}: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page') || 1);
  const router = useRouter();
  // .slice() parameters to be displayed in the pagination container below
  const slice = useMemo(() => {
    let start = (currentPage - 1) * itemsPerPage;
    if (start === 0) start = 1;
    let end = currentPage * itemsPerPage;
    if (end > totalItems) end = totalItems;
    return { start, end };
  }, [itemsPerPage, currentPage, totalItems]);

  //   Total number of pages
  const totalPages = useMemo(
    () => Math.ceil(totalItems / itemsPerPage),
    [itemsPerPage, totalItems]
  );

  // Display dots
  const paginationArray = useMemo(() => {
    const step = 2;
    const showingNumbers = 5;
    if (totalPages <= step + showingNumbers) {
      return new Array(totalPages).fill(null).map((_, index) => index + 1);
    }
    let startNumber = 2;
    let startDots = false;
    let endDots = false;
    if (currentPage > step + startNumber) {
      startDots = true;
      startNumber = currentPage - step;
    }
    if (currentPage + step < totalPages - 1) {
      endDots = true;
    }
    if (currentPage + step >= totalPages) {
      startNumber = totalPages - showingNumbers;
    }

    const showingNumbersArray = new Array(showingNumbers)
      .fill(null)
      .map((_, index) => index + startNumber);

    return [
      1,
      startDots ? '...' : '',
      ...showingNumbersArray,
      endDots ? '...' : '',
      totalPages,
    ].filter(Boolean);
  }, [currentPage, totalPages]);

  const createPageUrl = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  if (totalItems === 0) return null;

  return (
    <div
      className={`flex items-center gap-5 overflow-x-auto py-2 text-xs leading-[17px] ${paginationClassName}`}
    >
      <span className="hidden w-[120px] text-grey-3 sm:block">
        {`${slice.start} - ${slice.end} of
        ${totalItems} ${totalItems > 1 ? 'items' : 'item'}`}
      </span>

      <div className="item-center ml-auto flex justify-center gap-x-2">
        {/* Pagination list */}
        {totalPages > 1 && (
          <ArrowButton
            direction="left"
            currentPage={currentPage}
            setCurrentPage={(value) => createPageUrl(value)}
            totalPages={totalPages}
          />
        )}
        <div className="flex justify-center">
          <ul className="flex gap-x-2 rounded-[5px]">
            {paginationArray.map((element, index) => (
              <li key={String(index + 1)}>
                {element === '...' ? (
                  <span className="pointer-events-none grid h-[27px] w-[27px] place-content-center font-semibold">
                    ...
                  </span>
                ) : (
                  <NumberButton
                    currentPage={currentPage}
                    label={element.toString()}
                    setCurrentPage={(value) => createPageUrl(value)}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
        {totalPages > 1 && (
          <ArrowButton
            direction="right"
            currentPage={currentPage}
            setCurrentPage={(value) => createPageUrl(value)}
            totalPages={totalPages}
          />
        )}
      </div>
    </div>
  );
}
