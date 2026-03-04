import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function ErrorGlowingCircle() {
  return (
    <div className="relative">
      <motion.div
        className="absolute inset-0 rounded-full bg-tertiary-red/50"
        animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.6, 0.5] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'linear',
        }}
      />
      <div className="relative grid size-[5.75rem] place-content-center rounded-full bg-tertiary-red">
        <ShieldAlert className="text-2xl text-white" size={30} />
      </div>
    </div>
  );
}
