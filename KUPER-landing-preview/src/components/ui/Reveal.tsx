import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export type RevealDirection = 'up' | 'left' | 'right' | 'none';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  immediate?: boolean;
  className?: string;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  distance = 22,
  immediate = false,
  className = '',
}: RevealProps) {
  const initialOffset =
    direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
        ? { x: distance, y: 0 }
        : direction === 'up'
          ? { x: 0, y: distance }
          : { x: 0, y: 0 };

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, ...initialOffset }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
