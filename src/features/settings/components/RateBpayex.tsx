'use client';

import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import Modal from '@/components/Modal';
import Star from '@/public/images/linear-star.svg';
import { Button } from '@/components/ui/button';

export default function RateBpayex() {
  const [showRateBpayexModal, setShowRateBpayexModal] = useState<boolean>(false);
  const [selectedHoveredStarIndex, setSelectedHoveredStarIndex] = useState<number>(0);
  const [hoveredStarIndex, setHoveredStarIndex] = useState<number>(0);

  return (
    <>
      <Modal
        className="sm:max-w-[390px]"
        open={showRateBpayexModal}
        onClose={() => setShowRateBpayexModal(false)}
      >
        <h4 className="mt-5 text-center text-xl font-semibold">Rate Bpayex</h4>
        <p className="mt-2 text-pretty text-center text-sm">
          Thank you for using Bpayex, please leave us positive reviews and a five star rating.
        </p>
        <div className="items mx-auto mt-7 flex justify-center">
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              type="button"
              key={id}
              aria-label={`Rate Bpayex ${id} stars`}
              onMouseEnter={() => {
                if (id < selectedHoveredStarIndex) return;
                setHoveredStarIndex(id);
              }}
              onMouseLeave={() => {
                if (id < selectedHoveredStarIndex) return;
                setHoveredStarIndex(0);
              }}
              onClick={() => setSelectedHoveredStarIndex(id)}
              className="pr-3 last:pr-0"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.4952 2.48114L22.4957 2.4821C24.182 5.54074 25.5714 8.75473 26.6408 12.0793L26.6497 12.1072L26.6603 12.1345C26.7835 12.451 27 12.7227 27.2813 12.9135C27.5569 13.1004 27.8819 13.2008 28.2146 13.2022C31.09 13.2775 33.9559 13.5635 36.7895 14.058L36.7896 14.058C38.7429 14.3986 39.4979 16.6707 38.0896 18.0493L38.0893 18.0496C35.9495 20.1465 33.6628 22.0877 31.2465 23.8583C30.9832 24.0403 30.7838 24.3006 30.6767 24.6026C30.5665 24.9133 30.56 25.2514 30.6583 25.5662L30.661 25.5749L30.6639 25.5835C31.7394 28.8145 32.5078 32.1398 32.9587 35.5153C33.0942 36.5311 32.6386 37.3204 31.9331 37.7732C31.2085 38.2384 30.2397 38.3325 29.3953 37.899L29.3941 37.8984C26.5902 36.4635 23.9103 34.7981 21.3819 32.9193L21.3728 32.9126L21.3636 32.9061C21.0639 32.6939 20.7057 32.58 20.3385 32.58C19.9712 32.58 19.6131 32.6939 19.3133 32.9061L19.3045 32.9124L19.2957 32.9188C16.7654 34.7957 14.0851 36.4613 11.2821 37.8987L11.2816 37.899C10.4372 38.3325 9.46847 38.2384 8.7438 37.7732C8.0383 37.3204 7.58275 36.5311 7.71822 35.5153C8.16981 32.1398 8.93879 28.8146 10.0149 25.5837L10.0179 25.575L10.0206 25.5662C10.1189 25.2515 10.1124 24.9133 10.0022 24.6026C9.89516 24.3006 9.69571 24.0403 9.43244 23.8583C7.30063 22.2963 5.26934 20.6014 3.35068 18.7836C3.09366 18.5395 2.8393 18.2942 2.58759 18.0476L2.58695 18.0469C1.17986 16.6709 1.93333 14.3987 3.88734 14.058L3.88746 14.058C6.72001 13.5637 9.58494 13.2776 12.4592 13.2022C12.7922 13.2015 13.1176 13.1015 13.3937 12.9148C13.6759 12.724 13.8931 12.4518 14.0166 12.1344L14.027 12.1076L14.0358 12.0803C15.1089 8.756 16.4965 5.54174 18.1797 2.48121C19.1118 0.78966 21.5658 0.791038 22.4952 2.48114Z"
                  stroke="#00326D"
                  strokeWidth="1.95345"
                  fill={(hoveredStarIndex || selectedHoveredStarIndex) >= id ? '#00326D' : 'none'}
                />
              </svg>
            </button>
          ))}
        </div>
        <Button onClick={() => setShowRateBpayexModal(false)} className="mt-[1.875rem] w-full">
          Rate Bpayex
        </Button>
      </Modal>

      <button
        type="button"
        onClick={() => setShowRateBpayexModal(true)}
        className="rounded-10 flex w-full items-center justify-between p-2.5 hover:bg-primary-blue/10 dark:hover:bg-primary-blue/40"
      >
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-content-center rounded-[0.375rem] bg-[rgba(0,50,109,0.10)]">
            <Star />
          </div>
          <p className="text-sm font-semibold">Rate Bpayex</p>
        </div>
        <ChevronRight className="text-grey-3" />
      </button>
    </>
  );
}
