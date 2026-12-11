'use client';
import { motion } from 'motion/react';
import { useMotionPreference } from '@/components/motion-preferences';
export default function Template({ children }: { children: React.ReactNode }) {
  const { reduced } = useMotionPreference();
  return (
    <motion.div
      initial={false}
      animate={reduced ? undefined : { opacity: [0.9, 1], y: [6, 0] }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
