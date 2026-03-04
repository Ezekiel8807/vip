'use client';

import { cn } from '@/lib/utils';
import SendGifts from '@/public/images/send-gifts.png';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';
import { motion, PanInfo, useAnimation } from 'framer-motion';

export default function SliderMessages() {
  const [trackWidth, setTrackWidth] = useState(0); // Track the width dynamically
  const trackRef = useRef<HTMLDivElement | null>(null);
  const constraintsRef = useRef<HTMLDivElement | null>(null);
  const controls = useAnimation();

  useEffect(() => {
    if (trackRef.current && constraintsRef.current) {
      const totalWidth = trackRef.current.scrollWidth - constraintsRef.current.offsetWidth;
      setTrackWidth(totalWidth); // Calculate how far the track can scroll
    }
  }, []);

  const handleDragEnd = (_: MouseEvent, info: PanInfo) => {
    // Optional: If the drag is too short, snap back
    if (Math.abs(info.offset.x) < 100) {
      controls.start({ x: 0 });
    }
  };

  return (
    <div>
      <div ref={constraintsRef} className="overflow-x-auto">
        <motion.div
          ref={trackRef}
          className="flex cursor-grab gap-4"
          drag="x"
          dragConstraints={{ right: 0, left: -trackWidth }} // Allows sliding within bounds
          onDragEnd={handleDragEnd}
          whileTap={{ cursor: 'grabbing' }}
          dragTransition={{ bounceStiffness: 100, bounceDamping: 10 }} // Optional for smooth transition
        >
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <Image key={num} height={130} src={SendGifts} alt={`send-gifts-${num}`} priority />
          ))}
        </motion.div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-1.5">
        {[1, 2, 3].map((num) => (
          <button
            type="button"
            aria-label="scroll"
            key={num}
            className={cn('inline-block h-1 w-6', num !== 3 ? 'bg-gray-200' : 'bg-[#75A1FF]')}
          />
        ))}
      </div>
    </div>
  );
}
